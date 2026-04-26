#!/bin/bash

# Paystack Clone Setup Script
echo "🚀 Setting up Paystack Clone Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js version $NODE_VERSION is not supported. Please install Node.js v16 or higher."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

echo "✅ Backend dependencies installed"

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

echo "✅ Frontend dependencies installed"

# Create environment files
echo "📝 Creating environment files..."

# Backend .env
if [ ! -f "../backend/.env" ]; then
    cp ../backend/.env.example ../backend/.env
    echo "✅ Backend .env file created from template"
else
    echo "⚠️  Backend .env file already exists"
fi

# Frontend .env
if [ ! -f "../frontend/.env" ]; then
    cp ../frontend/.env.example ../frontend/.env
    echo "✅ Frontend .env file created from template"
else
    echo "⚠️  Frontend .env file already exists"
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Configure your environment variables:"
echo "   - backend/.env: Add your Supabase and Stripe credentials"
echo "   - frontend/.env: Add your Supabase URL and anon key"
echo ""
echo "2. Set up your Supabase database:"
echo "   - Create a new Supabase project"
echo "   - Run the SQL from backend/supabase-schema.sql"
echo "   - Configure authentication providers"
echo ""
echo "3. Set up your Stripe account:"
echo "   - Create a Stripe account"
echo "   - Get your API keys"
echo "   - Set up webhook endpoint for payment updates"
echo ""
echo "4. Start the application:"
echo "   - Backend: cd backend && npm run dev"
echo "   - Frontend: cd frontend && npm start"
echo ""
echo "🌐 The application will be available at:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend API: http://localhost:5000"
echo ""
echo "📚 For detailed instructions, see README.md"
