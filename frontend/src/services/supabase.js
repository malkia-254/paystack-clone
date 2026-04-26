import { createClient } from '@supabase/supabase-js';

// Load demo environment config
require('../env-config.js');

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

// Check if environment variables are defined
let supabaseClient;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables are missing. Using demo mode with mock authentication.');
  // Create a mock supabase client for demo purposes
  const mockUser = {
    id: 'demo-user-id',
    email: 'demo@example.com',
    user_metadata: { full_name: 'Demo User' }
  };
  
  const mockSession = {
    user: mockUser,
    access_token: 'demo-token',
    refresh_token: 'demo-refresh-token'
  };

  // Mock transactions data
  const mockTransactions = [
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

  supabaseClient = {
    auth: {
      getSession: () => Promise.resolve({ data: { session: mockSession }, error: null }),
      onAuthStateChange: (callback) => {
        // Simulate immediate auth state change
        setTimeout(() => callback('SIGNED_IN', mockSession), 100);
        return { data: { subscription: { unsubscribe: () => {} } } };
      },
      signInWithPassword: (credentials) => {
        // Simulate successful login for any credentials
        return Promise.resolve({ data: { user: mockUser, session: mockSession }, error: null });
      },
      signUp: (credentials) => {
        // Simulate successful signup
        return Promise.resolve({ data: { user: mockUser, session: mockSession }, error: null });
      },
      signOut: () => Promise.resolve({ error: null }),
      updateUser: (attributes) => Promise.resolve({ data: { user: { ...mockUser, ...attributes.user_metadata } }, error: null })
    },
    from: (table) => ({
      select: (columns) => ({
        eq: (column, value) => {
          if (table === 'transactions' && column === 'user_id') {
            return Promise.resolve({ data: mockTransactions, error: null });
          }
          return Promise.resolve({ data: [], error: null });
        },
        then: (callback) => {
          if (table === 'transactions') {
            return Promise.resolve({ data: mockTransactions, error: null });
          }
          return Promise.resolve({ data: [], error: null });
        }
      }),
      insert: (data) => {
        if (table === 'transactions') {
          const newTransaction = {
            ...data,
            id: Date.now().toString(),
            created_at: new Date().toISOString(),
            status: 'pending'
          };
          return Promise.resolve({ data: newTransaction, error: null });
        }
        return Promise.resolve({ data: null, error: new Error('Demo mode: Insert not supported for this table') });
      },
      update: (data) => Promise.resolve({ data: null, error: new Error('Demo mode: Update not supported') }),
      delete: () => Promise.resolve({ data: null, error: new Error('Demo mode: Delete not supported') })
    })
  };
} else {
  // Create real Supabase client
  supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    }
  });
}

export const supabase = supabaseClient;
export default supabase;
