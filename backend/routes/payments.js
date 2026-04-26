const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { v4: uuidv4 } = require('uuid');
const stripe = require('../config/stripe');
const supabase = require('../config/supabase');

// Validation schemas
const createCheckoutSessionSchema = Joi.object({
  email: Joi.string().email().required(),
  amount: Joi.number().positive().required(),
  userId: Joi.string().uuid().required(),
  metadata: Joi.object().optional()
});

// Create Stripe Checkout Session
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { error } = createCheckoutSessionSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { email, amount, userId, metadata = {} } = req.body;

    // Verify user exists
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (userError || !user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Create transaction record
    const transactionId = uuidv4();
    const { data: transaction, error: transactionError } = await supabase
      .from('transactions')
      .insert([
        {
          id: transactionId,
          user_id: userId,
          email: email,
          amount: Math.round(amount * 100), // Convert to cents
          status: 'pending',
          metadata: { ...metadata, source: 'checkout_session' }
        }
      ])
      .select()
      .single();

    if (transactionError) {
      return res.status(400).json({ error: transactionError.message });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Payment',
              description: `Payment of $${amount.toFixed(2)}`,
            },
            unit_amount: Math.round(amount * 100), // Amount in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`,
      metadata: {
        transaction_id: transactionId,
        user_id: userId
      }
    });

    // Update transaction with Stripe session ID
    await supabase
      .from('transactions')
      .update({ stripe_checkout_session_id: session.id })
      .eq('id', transactionId);

    res.json({
      sessionId: session.id,
      url: session.url,
      transactionId: transactionId
    });

  } catch (error) {
    console.error('Create checkout session error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Stripe Webhook endpoint
router.post('/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.status(400).send(`Webhook signature verification failed.`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      await handleCheckoutSessionCompleted(session);
      break;

    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handlePaymentIntentSucceeded(paymentIntent);
      break;

    case 'payment_intent.payment_failed':
      const failedPaymentIntent = event.data.object;
      await handlePaymentIntentFailed(failedPaymentIntent);
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a 200 response to acknowledge receipt of the event
  res.send();
});

// Helper function to handle completed checkout session
async function handleCheckoutSessionCompleted(session) {
  try {
    const transactionId = session.metadata.transaction_id;
    const userId = session.metadata.user_id;

    // Update transaction status
    await supabase
      .from('transactions')
      .update({
        status: 'processing',
        stripe_payment_intent_id: session.payment_intent
      })
      .eq('id', transactionId);

    console.log(`Checkout session completed for transaction ${transactionId}`);

  } catch (error) {
    console.error('Error handling checkout session completed:', error);
  }
}

// Helper function to handle successful payment intent
async function handlePaymentIntentSucceeded(paymentIntent) {
  try {
    // Find transaction by payment intent ID
    const { data: transaction, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('stripe_payment_intent_id', paymentIntent.id)
      .single();

    if (error || !transaction) {
      console.log('Transaction not found for payment intent:', paymentIntent.id);
      return;
    }

    // Update transaction status to succeeded
    await supabase
      .from('transactions')
      .update({
        status: 'succeeded',
        metadata: {
          ...transaction.metadata,
          payment_intent_id: paymentIntent.id,
          received_at: new Date().toISOString()
        }
      })
      .eq('id', transaction.id);

    console.log(`Payment succeeded for transaction ${transaction.id}`);

  } catch (error) {
    console.error('Error handling payment intent succeeded:', error);
  }
}

// Helper function to handle failed payment intent
async function handlePaymentIntentFailed(paymentIntent) {
  try {
    // Find transaction by payment intent ID
    const { data: transaction, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('stripe_payment_intent_id', paymentIntent.id)
      .single();

    if (error || !transaction) {
      console.log('Transaction not found for payment intent:', paymentIntent.id);
      return;
    }

    // Update transaction status to failed
    await supabase
      .from('transactions')
      .update({
        status: 'failed',
        metadata: {
          ...transaction.metadata,
          payment_intent_id: paymentIntent.id,
          failure_reason: paymentIntent.last_payment_error?.message || 'Unknown error',
          failed_at: new Date().toISOString()
        }
      })
      .eq('id', transaction.id);

    console.log(`Payment failed for transaction ${transaction.id}`);

  } catch (error) {
    console.error('Error handling payment intent failed:', error);
  }
}

// Get payment session details
router.get('/session/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    // Get transaction details
    const { data: transaction, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('stripe_checkout_session_id', sessionId)
      .single();

    if (error || !transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({
      session: {
        id: session.id,
        status: session.status,
        payment_status: session.payment_status,
        customer_email: session.customer_email
      },
      transaction
    });

  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
