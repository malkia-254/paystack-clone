import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CreditCard, Mail, DollarSign, ArrowRight } from 'lucide-react';

import { paymentAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../UI/LoadingSpinner';

const PaymentPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    
    try {
      const paymentData = {
        email: data.email,
        amount: parseFloat(data.amount),
        userId: user.id,
        metadata: {
          description: data.description || 'Payment via Paystack Clone'
        }
      };

      const response = await paymentAPI.createCheckoutSession(paymentData);
      
      if (response.data) {
        // Redirect to Stripe Checkout
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error(error.response?.data?.error || 'Failed to create payment session');
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedAmounts = [10, 25, 50, 100, 250, 500];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Payment</h1>
        <p className="text-gray-600">Accept payments from your customers securely</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Customer Email */}
          <div>
            <label htmlFor="email" className="label">
              Customer Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                {...register('email', {
                  required: 'Customer email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                type="email"
                className="input pl-10"
                placeholder="customer@example.com"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-danger-600">{errors.email.message}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label htmlFor="amount" className="label">
              Amount (USD)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              <input
                {...register('amount', {
                  required: 'Amount is required',
                  min: {
                    value: 0.50,
                    message: 'Minimum amount is $0.50'
                  },
                  max: {
                    value: 10000,
                    message: 'Maximum amount is $10,000'
                  }
                })}
                type="number"
                step="0.01"
                className="input pl-10"
                placeholder="25.00"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-sm text-danger-600">{errors.amount.message}</p>
            )}
            
            {/* Suggested Amounts */}
            <div className="mt-3">
              <p className="text-sm text-gray-600 mb-2">Quick amounts:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => {
                      document.getElementById('amount').value = amount;
                      // Trigger react-hook-form update
                      const event = new Event('input', { bubbles: true });
                      document.getElementById('amount').dispatchEvent(event);
                    }}
                    className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-primary-500 hover:text-primary-600 transition-colors"
                  >
                    ${amount}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="label">
              Description (Optional)
            </label>
            <textarea
              {...register('description')}
              rows={3}
              className="input"
              placeholder="Payment for products/services..."
            />
          </div>

          {/* Payment Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Payment Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium" id="summary-amount">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Processing Fee</span>
                <span className="font-medium">$0.00</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="font-bold text-lg text-gray-900" id="summary-total">$0.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn btn-primary flex items-center justify-center py-3"
            >
              {isLoading ? (
                <LoadingSpinner size="small" />
              ) : (
                <>
                  Continue to Payment
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </div>

          {/* Security Notice */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <CreditCard className="h-5 w-5 text-primary-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-primary-800">
                  Secure Payment Processing
                </h3>
                <div className="mt-2 text-sm text-primary-700">
                  <p>• Payments are processed securely via Stripe</p>
                  <p>• Customer data is encrypted and protected</p>
                  <p>• PCI DSS compliant payment infrastructure</p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
