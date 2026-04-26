import axios from 'axios';

// Import demo store for interactive mode
import demoStore from './demoStore';

// Load demo environment config
require('../env-config.js');

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    try {
      // Import supabase dynamically to avoid circular dependencies
      const { supabase } = await import('./supabase');
      
      // Get session from Supabase
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.access_token) {
        config.headers.Authorization = `Bearer ${session.access_token}`;
      }
      
      return config;
    } catch (error) {
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (userData) => {
    try {
      return await api.post('/api/auth/register', userData);
    } catch (error) {
      // Fallback to mock auth in demo mode
      console.log('Using mock auth API');
      return { data: { user: { id: 'demo-user-id', email: userData.email } } };
    }
  },
  login: async (credentials) => {
    try {
      return await api.post('/api/auth/login', credentials);
    } catch (error) {
      // Fallback to mock auth in demo mode
      console.log('Using mock auth API');
      return { data: { user: { id: 'demo-user-id', email: credentials.email }, session: { access_token: 'demo-token' } } };
    }
  },
  logout: async () => {
    try {
      return await api.post('/api/auth/logout');
    } catch (error) {
      // Fallback to mock logout in demo mode
      console.log('Using mock auth API');
      return { data: { message: 'Logged out successfully' } };
    }
  },
  getCurrentUser: async () => {
    try {
      return await api.get('/api/auth/me');
    } catch (error) {
      // Fallback to mock user in demo mode
      console.log('Using mock auth API');
      return { data: { user: { id: 'demo-user-id', email: 'demo@example.com' } } };
    }
  },
};

// Payment API
export const paymentAPI = {
  createCheckoutSession: async (paymentData) => {
    try {
      return await api.post('/api/payments/create-checkout-session', paymentData);
    } catch (error) {
      // Create interactive demo payment
      console.log('Using interactive demo payment API');
      const transactionId = 'demo-transaction-' + Date.now();
      const sessionId = 'demo-session-' + Date.now();
      
      // Add transaction to demo store
      demoStore.addTransaction({
        id: transactionId,
        email: paymentData.email,
        amount: paymentData.amount * 100, // Convert to cents
        status: 'pending',
        metadata: { 
          source: 'demo-payment',
          sessionId: sessionId
        }
      });
      
      return { 
        data: { 
          sessionId, 
          url: `#/payment/success?session_id=${sessionId}`,
          transactionId 
        } 
      };
    }
  },
  getSessionDetails: async (sessionId) => {
    try {
      return await api.get(`/api/payments/session/${sessionId}`);
    } catch (error) {
      // Use interactive demo store for session details
      console.log('Using interactive demo payment API for session details');
      
      // Find transaction by session ID
      const state = demoStore.getState();
      const transaction = state.transactions.find(t => 
        t.metadata?.sessionId === sessionId
      );
      
      if (transaction) {
        // Update transaction status to succeeded
        demoStore.updateTransactionStatus(transaction.id, 'succeeded');
        
        return { 
          data: { 
            session: { 
              payment_status: 'succeeded', 
              customer_email: transaction.email,
              session_id: sessionId
            },
            transaction: {
              ...transaction,
              status: 'succeeded'
            }
          } 
        };
      }
      
      // Fallback to demo session
      return { 
        data: { 
          session: { 
            payment_status: 'succeeded', 
            customer_email: 'demo@example.com',
            session_id: sessionId
          },
          transaction: { 
            amount: 5000, 
            status: 'succeeded', 
            created_at: new Date().toISOString(),
            email: 'demo@example.com'
          }
        } 
      };
    }
  },
};

// Transaction API
export const transactionAPI = {
  getTransactions: async (params) => {
    try {
      return await api.get('/api/transactions', { params });
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store for transactions');
      const result = demoStore.getTransactions(params);
      return { data: result };
    }
  },
  getBalance: async () => {
    try {
      return await api.get('/api/transactions/balance');
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store for balance');
      const balance = demoStore.calculateBalance();
      return { data: balance };
    }
  },
  getTransaction: async (transactionId) => {
    try {
      return await api.get(`/api/transactions/${transactionId}`);
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store for single transaction');
      const transaction = demoStore.getTransaction(transactionId);
      return { data: transaction };
    }
  },
  getStats: async () => {
    try {
      return await api.get('/api/transactions/stats/overview');
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store for stats');
      const stats = demoStore.calculateStats();
      return { data: stats };
    }
  },
  // Add new transaction for interactive demo
  createTransaction: async (transactionData) => {
    try {
      return await api.post('/api/transactions', transactionData);
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store to create transaction');
      const newTransaction = demoStore.addTransaction(transactionData);
      return { data: newTransaction };
    }
  },
  // Update transaction status for interactive demo
  updateTransactionStatus: async (transactionId, status) => {
    try {
      return await api.patch(`/api/transactions/${transactionId}`, { status });
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store to update transaction status');
      const updatedTransaction = demoStore.updateTransactionStatus(transactionId, status);
      return { data: updatedTransaction };
    }
  },
  // Delete transaction for interactive demo
  deleteTransaction: async (transactionId) => {
    try {
      return await api.delete(`/api/transactions/${transactionId}`);
    } catch (error) {
      // Use interactive demo store
      console.log('Using interactive demo store to delete transaction');
      const deletedTransaction = demoStore.deleteTransaction(transactionId);
      return { data: deletedTransaction };
    }
  },
};

export default api;
