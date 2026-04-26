const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// Get user transactions
router.get('/', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);
    
    // Verify token with Supabase
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Get query parameters for pagination and filtering
    const { page = 1, limit = 20, status, startDate, endDate } = req.query;
    const offset = (page - 1) * limit;

    // Build query
    let query = supabase
      .from('transactions')
      .select('*', { count: 'exact' })
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }

    if (startDate) {
      query = query.gte('created_at', startDate);
    }

    if (endDate) {
      query = query.lte('created_at', endDate);
    }

    // Apply pagination
    query = query.range(offset, offset + limit - 1);

    const { data: transactions, error, count } = await query;

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      transactions: transactions || [],
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });

  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user balance
router.get('/balance', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);
    
    // Verify token with Supabase
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Get total balance from successful transactions
    const { data: balanceData, error } = await supabase
      .from('transactions')
      .select('amount')
      .eq('user_id', user.id)
      .eq('status', 'succeeded');

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    const totalBalance = balanceData.reduce((sum, transaction) => sum + transaction.amount, 0);

    // Get transaction counts by status
    const { data: statusCounts } = await supabase
      .from('transactions')
      .select('status', { count: 'exact', head: true })
      .eq('user_id', user.id);

    const statusSummary = {};
    if (statusCounts) {
      for (const status of ['succeeded', 'pending', 'failed', 'processing']) {
        const { count } = await supabase
          .from('transactions')
          .select('status', { count: 'exact', head: true })
          .eq('user_id', user.id)
          .eq('status', status);
        
        statusSummary[status] = count || 0;
      }
    }

    res.json({
      balance: totalBalance,
      balanceFormatted: (totalBalance / 100).toFixed(2), // Convert from cents to dollars
      currency: 'USD',
      statusSummary
    });

  } catch (error) {
    console.error('Get balance error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single transaction details
router.get('/:transactionId', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);
    const { transactionId } = req.params;
    
    // Verify token with Supabase
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Get transaction details
    const { data: transaction, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('id', transactionId)
      .eq('user_id', user.id)
      .single();

    if (error || !transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ transaction });

  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get transaction statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);
    
    // Verify token with Supabase
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Get transactions for the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const { data: recentTransactions, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .gte('created_at', thirtyDaysAgo.toISOString())
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Calculate statistics
    const totalAmount = recentTransactions.reduce((sum, t) => sum + t.amount, 0);
    const successfulTransactions = recentTransactions.filter(t => t.status === 'succeeded');
    const successfulAmount = successfulTransactions.reduce((sum, t) => sum + t.amount, 0);

    // Group by day for chart data
    const dailyStats = {};
    recentTransactions.forEach(transaction => {
      const date = new Date(transaction.created_at).toLocaleDateString();
      if (!dailyStats[date]) {
        dailyStats[date] = { date, amount: 0, count: 0 };
      }
      dailyStats[date].amount += transaction.amount;
      dailyStats[date].count += 1;
    });

    res.json({
      overview: {
        totalTransactions: recentTransactions.length,
        successfulTransactions: successfulTransactions.length,
        totalAmount: totalAmount,
        successfulAmount: successfulAmount,
        successRate: recentTransactions.length > 0 
          ? (successfulTransactions.length / recentTransactions.length * 100).toFixed(2)
          : 0
      },
      dailyStats: Object.values(dailyStats).sort((a, b) => new Date(a.date) - new Date(b.date))
    });

  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
