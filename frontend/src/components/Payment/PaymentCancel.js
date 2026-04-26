import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle, ArrowLeft, RefreshCw } from 'lucide-react';

const PaymentCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-danger-100 mb-6">
            <XCircle className="h-8 w-8 text-danger-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Cancelled
          </h1>
          
          <p className="text-gray-600 mb-8">
            Your payment was cancelled. No charges were made to your account.
          </p>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8 text-left">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">What happened?</h2>
            
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="text-danger-600 mr-2">•</span>
                You cancelled the payment process
              </li>
              <li className="flex items-start">
                <span className="text-danger-600 mr-2">•</span>
                No money was charged from your account
              </li>
              <li className="flex items-start">
                <span className="text-danger-600 mr-2">•</span>
                You can try again anytime
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate('/payment')}
              className="w-full btn btn-primary flex items-center justify-center"
            >
              Try Again
              <RefreshCw className="w-4 h-4 ml-2" />
            </button>
            
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full btn btn-secondary flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Need help?{' '}
              <a href="#" className="text-primary-600 hover:text-primary-500">
                Contact Support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;
