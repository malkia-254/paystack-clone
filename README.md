# 💳 Paystack Clone

A full-stack web application that replicates the core functionality of Paystack, built with modern web technologies. This project demonstrates a complete payment processing platform with authentication, transaction management, and real-time dashboard analytics.

## 🚀 Live Demo

- **Frontend**: [Live Demo Link](#) (Coming Soon)
- **Interactive Demo Mode**: ✅ Fully functional without external services
- **GitHub Repository**: [View on GitHub](#)

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Router v6** - Declarative routing with modern patterns
- **React Hook Form** - Performant forms with minimal re-renders
- **Axios** - Promise-based HTTP client with interceptors
- **React Hot Toast** - Beautiful notifications with smooth animations
- **Lucide React** - Consistent icon toolkit
- **Date-fns** - Modern JavaScript date utilities
- **Recharts** - Interactive React charts for data visualization

### Backend
- **Node.js** - JavaScript runtime with ES6+ support
- **Express.js** - Fast, minimalist web framework
- **Supabase** - Open source Firebase alternative (PostgreSQL + Auth)
- **Stripe** - Industry-standard payment processing
- **Helmet.js** - Security middleware for Express
- **Express Rate Limit** - DDoS protection and rate limiting
- **Joi** - Powerful data validation library
- **UUID** - RFC-compliant unique ID generation

## ✨ Features

### 🔐 Authentication System
- **User Registration & Login** with email/password validation
- **Secure Session Management** with JWT tokens
- **Password Security** with bcrypt hashing
- **Auto-login** in demo mode for instant access

### 📊 Merchant Dashboard
- **Real-time Balance Display** with automatic updates
- **Transaction Analytics** with interactive charts
- **Revenue Tracking** with daily/monthly statistics
- **Success Rate Metrics** with visual indicators
- **Recent Transactions** with quick actions

### 💳 Payment Processing
- **Custom Payment Links** with flexible pricing
- **Stripe Checkout Integration** for secure payments
- **Real-time Status Updates** via webhooks
- **Payment Success/Failure Pages** with proper routing
- **Transaction History** with detailed views

### 📈 Transaction Management
- **Complete Transaction History** with pagination
- **Advanced Filtering** by status, date, and search
- **CSV Export** for accounting purposes
- **Transaction Details** with full audit trail
- **Real-time Updates** when new payments are processed

### 🎨 User Interface
- **Modern Fintech Design** inspired by Paystack
- **Responsive Layout** that works on all devices
- **Interactive Sidebar Navigation** with smooth transitions
- **Loading States & Error Handling** for better UX
- **Dark Mode Support** (planned for v2.0)

### 🎯 Interactive Demo Mode
- **Zero Configuration Required** - works out of the box
- **Mock Data Generation** for realistic testing
- **State Persistence** during user sessions
- **Real-time Updates** when creating payments
- **Full CRUD Operations** on demo data

## 📁 Project Structure

```
paystack-clone/
├── 📂 backend/                 # Express.js API server
│   ├── 📂 config/              # Configuration files
│   │   ├── 🔧 supabase.js     # Supabase client setup
│   │   └── 💳 stripe.js       # Stripe client configuration
│   ├── 📂 routes/              # API route handlers
│   │   ├── 🔑 auth.js         # Authentication endpoints
│   │   ├── 💰 payments.js     # Payment processing
│   │   └── 📊 transactions.js # Transaction management
│   ├── 📄 .env.example        # Environment variables template
│   ├── 📄 package.json        # Backend dependencies
│   ├── 🚀 server.js           # Main server entry point
│   └── 🗄️ supabase-schema.sql # Database schema
├── 📂 frontend/               # React.js application
│   ├── 📂 public/              # Static assets
│   ├── 📂 src/                 # Source code
│   │   ├── 📂 components/     # React components
│   │   │   ├── 📂 Auth/       # Authentication components
│   │   │   ├── 📂 Dashboard/   # Dashboard components
│   │   │   ├── 📂 Layout/      # Layout components
│   │   │   ├── 📂 Payment/     # Payment components
│   │   │   ├── 📂 Settings/    # Settings components
│   │   │   ├── 📂 Transactions/ # Transaction components
│   │   │   └── 📂 UI/         # Reusable UI components
│   │   ├── 📂 context/         # React context providers
│   │   ├── 📂 services/        # API services & utilities
│   │   ├── 📄 App.js           # Main application component
│   │   └── 📄 index.js         # Application entry point
│   ├── 📄 .env.example         # Environment variables template
│   ├── 📄 package.json         # Frontend dependencies
│   └── ⚙️ tailwind.config.js   # Tailwind CSS configuration
├── 📄 README.md                # Project documentation
├── 🚀 setup.sh                 # Automated setup script
└── 📄 LICENSE                  # MIT License
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16 or higher
- **npm** or **yarn** package manager
- **Git** for version control

### 🎯 One-Click Setup (Recommended)

```bash
# Clone and setup automatically
git clone <repository-url>
cd paystack-clone
chmod +x setup.sh
./setup.sh
```

### 📦 Manual Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd paystack-clone
   ```

2. **Install dependencies**
   ```bash
   # Backend dependencies
   cd backend && npm install
   
   # Frontend dependencies
   cd ../frontend && npm install
   ```

3. **Start the application**
   ```bash
   # Start backend (terminal 1)
   cd backend && npm run dev
   
   # Start frontend (terminal 2)
   cd frontend && npm start
   ```

4. **Access the application**
   - 🌐 **Frontend**: http://localhost:3000
   - 🔌 **Backend API**: http://localhost:5000

## 🎮 Demo Mode

The application includes a fully functional **interactive demo mode** that requires no configuration:

- ✅ **Auto-login** as demo user
- ✅ **Sample transactions** with realistic data
- ✅ **Create payments** that update in real-time
- ✅ **Interactive dashboard** with live updates
- ✅ **Full feature exploration** without setup

## 🔧 Production Setup

### Environment Variables

**Backend (.env)**
```env
PORT=5000
NODE_ENV=development
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**
```env
REACT_APP_SUPABASE_URL=your-supabase-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
REACT_APP_BACKEND_URL=http://localhost:5000
```

### Database Setup

1. **Create Supabase Project**
   - Sign up at [supabase.com](https://supabase.com)
   - Create a new project
   - Note your project URL and keys

2. **Run Database Schema**
   ```sql
   -- Execute the contents of backend/supabase-schema.sql
   -- This creates users and transactions tables
   ```

3. **Configure Authentication**
   - Enable email/password authentication
   - Set up Row Level Security (RLS) policies
   - Configure session settings

### Stripe Setup

1. **Create Stripe Account**
   - Sign up at [stripe.com](https://stripe.com)
   - Get your API keys from the dashboard

2. **Configure Webhooks**
   - Add webhook endpoint: `https://your-domain.com/api/payments/webhook`
   - Select events: `checkout.session.completed`, `payment_intent.succeeded`, `payment_intent.payment_failed`

## 📡 API Documentation

### Authentication Endpoints
```http
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
POST /api/auth/logout      # User logout
GET  /api/auth/me          # Get current user
```

### Payment Endpoints
```http
POST /api/payments/create-checkout-session  # Create payment session
POST /api/payments/webhook                  # Stripe webhook handler
GET  /api/payments/session/:sessionId      # Get session details
```

### Transaction Endpoints
```http
GET /api/transactions              # Get transactions (with pagination)
GET /api/transactions/balance      # Get user balance
GET /api/transactions/:id          # Get transaction details
GET /api/transactions/stats/overview # Get statistics
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Transactions Table
```sql
CREATE TABLE transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  amount INTEGER NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'succeeded', 'failed', 'processing')),
  stripe_session_id VARCHAR(255),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🔒 Security Features

### Authentication Security
- 🔐 **Password Hashing** with bcrypt
- 🎫 **JWT Token-based** authentication
- 🛡️ **Session Management** with secure cookies
- ✅ **Input Validation** using Joi schemas

### API Security
- 🌐 **CORS Configuration** for cross-origin requests
- 🚦 **Rate Limiting** to prevent abuse
- 📝 **Request Validation** for all inputs
- 🔍 **SQL Injection Prevention** with parameterized queries
- 🛡️ **XSS Protection** with proper sanitization

### Payment Security
- 🔐 **Webhook Signature Verification** for Stripe
- 💳 **Secure Payment Processing** with Stripe
- 📋 **PCI Compliance** considerations
- 🔒 **Environment Variable Protection**

## 🧪 Testing

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# End-to-end tests
npm run test:e2e
```

### Test Coverage
- ✅ Authentication flows
- ✅ Payment processing
- ✅ Transaction management
- ✅ API endpoints
- ✅ UI components
- ✅ Error handling

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
# Build for production
cd frontend && npm run build

# Deploy to Vercel
vercel --prod

# Or deploy to Netlify
netlify deploy --prod --dir=build
```

### Backend Deployment (Heroku/Railway)
```bash
# Deploy to Heroku
heroku create
git push heroku main

# Or deploy to Railway
railway login
railway deploy
```

### Database Deployment
- 🗄️ **Supabase Hosting** for production database
- 🔄 **Connection Pooling** for performance
- 💾 **Automated Backups** for data safety
- 📊 **Performance Monitoring** with Supabase dashboard

## 🤝 Contributing

1. **Fork the repository**
   ```bash
   git fork <repository-url>
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add tests for new features
   - Update documentation

4. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```

5. **Push and create a Pull Request**
   ```bash
   git push origin feature/amazing-feature
   ```

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Paystack** for the inspiration and design patterns
- **Stripe** for excellent payment processing APIs
- **Supabase** for the amazing backend services
- **React** and **Tailwind CSS** communities
- All contributors and supporters

## 📞 Support

If you need help or have questions:

- 🐛 **Report Issues**: [GitHub Issues](#)
- 💬 **Discussions**: [GitHub Discussions](#)
- 📧 **Email**: support@example.com
- 📖 **Documentation**: [Wiki](#)

---

## 🌟 Show Your Support

If you find this project helpful, please consider:

- ⭐ **Starring** the repository
- 🍴 **Forking** for your own projects
- 🐦 **Sharing** on social media
- ☕ **Buying me a coffee** (link in profile)

---

**⚠️ Important**: This is a demo project for educational purposes. Do not use in production without proper security audits and testing.

**🔄 Note**: The interactive demo mode allows you to explore all features without any external services or API keys. Enjoy the full experience right out of the box!
