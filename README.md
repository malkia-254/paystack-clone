# Paystack Clone - Payment Processing Platform

A full-stack web application that mimics the core functionality of Paystack using React, Node.js, Supabase, and Stripe.

## Tech Stack

- **Frontend**: React with Tailwind CSS
- **Backend**: Node.js with Express
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe

## Features

- User authentication (sign up, login, logout)
- Merchant dashboard with balance and transaction history
- Payment processing with Stripe Checkout
- Real-time payment status updates via webhooks
- Clean fintech-style UI inspired by Paystack

## Project Structure

```
paystack-clone/
├── frontend/          # React application
├── backend/           # Express server
└── README.md         # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account
- Stripe account

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

#### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Supabase
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

#### Frontend Environment Variables

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_BACKEND_URL=http://localhost:5000
```

### 3. Database Setup

1. Create a new project in Supabase
2. Run the SQL schema provided in `backend/supabase-schema.sql`
3. Set up authentication providers in Supabase dashboard

### 4. Stripe Setup

1. Create a Stripe account
2. Get your API keys from the Stripe dashboard
3. Set up a webhook endpoint for payment updates

### 5. Run the Application

```bash
# Start the backend server
cd backend
npm run dev

# In a new terminal, start the frontend
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Payments
- `POST /api/payments/create-checkout-session` - Create Stripe checkout session
- `POST /api/payments/webhook` - Stripe webhook endpoint

### Transactions
- `GET /api/transactions` - Get user transactions
- `GET /api/transactions/balance` - Get user balance

## Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `email` (Text, Unique)
- `created_at` (Timestamp)

### Transactions Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key)
- `email` (Text)
- `amount` (Integer)
- `status` (Text)
- `stripe_payment_intent_id` (Text)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

## Security Notes

- All API keys are stored in environment variables
- Input validation on both frontend and backend
- CORS protection enabled
- Webhook signature verification for Stripe

## Testing

The application includes sample dummy data for testing. You can create test payments using Stripe's test card numbers.

## License

MIT License
