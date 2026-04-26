// Temporary environment configuration for demo
// In production, use proper .env files

process.env.PORT = '5000';
process.env.NODE_ENV = 'development';
process.env.FRONTEND_URL = 'http://localhost:3000';

// Supabase configuration (replace with actual values)
process.env.SUPABASE_URL = 'https://demo.supabase.co';
process.env.SUPABASE_ANON_KEY = 'demo-anon-key';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'demo-service-key';

// Stripe configuration (replace with actual values)
process.env.STRIPE_SECRET_KEY = 'sk_test_demo';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_demo';

module.exports = {};
