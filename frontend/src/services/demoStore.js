// In-memory demo store for interactive demo mode
class DemoStore {
  constructor() {
    this.transactions = [
      {
        id: '1',
        user_id: 'demo-user-id',
        email: 'customer1@example.com',
        amount: 5000,
        status: 'succeeded',
        created_at: new Date(Date.now() - 86400000).toISOString(),
        metadata: { source: 'demo' }
      },
      {
        id: '2',
        user_id: 'demo-user-id',
        email: 'customer2@example.com',
        amount: 2500,
        status: 'succeeded',
        created_at: new Date(Date.now() - 172800000).toISOString(),
        metadata: { source: 'demo' }
      },
      {
        id: '3',
        user_id: 'demo-user-id',
        email: 'customer3@example.com',
        amount: 10000,
        status: 'pending',
        created_at: new Date(Date.now() - 3600000).toISOString(),
        metadata: { source: 'demo' }
      }
    ];
    
    this.user = {
      id: 'demo-user-id',
      email: 'demo@example.com',
      user_metadata: { full_name: 'Demo User' }
    };
    
    this.listeners = [];
  }

  // Subscribe to store changes
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify listeners of changes
  notify() {
    this.listeners.forEach(listener => listener(this.getState()));
  }

  // Get current state
  getState() {
    return {
      transactions: this.transactions,
      user: this.user,
      balance: this.calculateBalance(),
      stats: this.calculateStats()
    };
  }

  // Calculate balance from successful transactions
  calculateBalance() {
    const successfulAmount = this.transactions
      .filter(t => t.status === 'succeeded')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      balance: successfulAmount,
      balanceFormatted: (successfulAmount / 100).toFixed(2),
      currency: 'USD',
      statusSummary: {
        succeeded: this.transactions.filter(t => t.status === 'succeeded').length,
        pending: this.transactions.filter(t => t.status === 'pending').length,
        failed: this.transactions.filter(t => t.status === 'failed').length,
        processing: this.transactions.filter(t => t.status === 'processing').length
      }
    };
  }

  // Calculate transaction statistics
  calculateStats() {
    const totalTransactions = this.transactions.length;
    const successfulTransactions = this.transactions.filter(t => t.status === 'succeeded').length;
    const totalAmount = this.transactions.reduce((sum, t) => sum + t.amount, 0);
    const successfulAmount = this.transactions
      .filter(t => t.status === 'succeeded')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      overview: {
        totalTransactions,
        successfulTransactions,
        totalAmount,
        successfulAmount,
        successRate: totalTransactions > 0 ? (successfulTransactions / totalTransactions * 100).toFixed(2) : 0
      },
      dailyStats: this.getDailyStats()
    };
  }

  // Get daily statistics
  getDailyStats() {
    const dailyMap = {};
    
    this.transactions.forEach(transaction => {
      const date = new Date(transaction.created_at).toLocaleDateString();
      if (!dailyMap[date]) {
        dailyMap[date] = { amount: 0, count: 0 };
      }
      dailyMap[date].amount += transaction.amount;
      dailyMap[date].count += 1;
    });

    return Object.entries(dailyMap).map(([date, stats]) => ({
      date,
      amount: stats.amount,
      count: stats.count
    }));
  }

  // Add new transaction
  addTransaction(transactionData) {
    const newTransaction = {
      id: Date.now().toString(),
      user_id: 'demo-user-id',
      ...transactionData,
      created_at: new Date().toISOString(),
      metadata: { source: 'demo', ...transactionData.metadata }
    };
    
    this.transactions.unshift(newTransaction);
    this.notify();
    return newTransaction;
  }

  // Update transaction status
  updateTransactionStatus(transactionId, status) {
    const transaction = this.transactions.find(t => t.id === transactionId);
    if (transaction) {
      transaction.status = status;
      this.notify();
      return transaction;
    }
    return null;
  }

  // Update user profile
  updateUser(userData) {
    this.user = { ...this.user, ...userData };
    this.notify();
    return this.user;
  }

  // Get transactions with pagination and filtering
  getTransactions(params = {}) {
    let filteredTransactions = [...this.transactions];
    
    // Apply status filter
    if (params.status) {
      filteredTransactions = filteredTransactions.filter(t => t.status === params.status);
    }
    
    // Apply search filter
    if (params.search) {
      const searchLower = params.search.toLowerCase();
      filteredTransactions = filteredTransactions.filter(t => 
        t.email.toLowerCase().includes(searchLower) ||
        t.id.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply date range filter
    if (params.startDate) {
      filteredTransactions = filteredTransactions.filter(t => 
        new Date(t.created_at) >= new Date(params.startDate)
      );
    }
    
    if (params.endDate) {
      filteredTransactions = filteredTransactions.filter(t => 
        new Date(t.created_at) <= new Date(params.endDate)
      );
    }
    
    // Sort by date (newest first)
    filteredTransactions.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    
    // Apply pagination
    const page = parseInt(params.page) || 1;
    const limit = parseInt(params.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedTransactions = filteredTransactions.slice(startIndex, endIndex);
    
    return {
      transactions: paginatedTransactions,
      pagination: {
        page,
        limit,
        total: filteredTransactions.length,
        pages: Math.ceil(filteredTransactions.length / limit)
      }
    };
  }

  // Get single transaction
  getTransaction(transactionId) {
    return this.transactions.find(t => t.id === transactionId);
  }

  // Delete transaction
  deleteTransaction(transactionId) {
    const index = this.transactions.findIndex(t => t.id === transactionId);
    if (index !== -1) {
      const deleted = this.transactions.splice(index, 1)[0];
      this.notify();
      return deleted;
    }
    return null;
  }
}

// Create singleton instance
const demoStore = new DemoStore();

export default demoStore;
