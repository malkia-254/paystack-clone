import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowRight, Home } from 'lucide-react';
import toast from 'react-hot-toast';

import { paymentAPI } from '../../services/api';
import LoadingSpinner from '../UI/LoadingSpinner';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [paymentDetails, setPaymentDetails] = useState(null);
  
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      fetchPaymentDetails();
    } else {
      setLoading(false);
    }
  }, [sessionId]);

  const fetchPaymentDetails = async () => {
    try {
      setLoading(true);
      const response = await paymentAPI.getSessionDetails(sessionId);
      
      if (response.data) {
        setPaymentDetails(response.data);
      }
    } catch (error) {
      console.error('Error fetching payment details:', error);
      toast.error('Unable to fetch payment details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-success-100 mb-6">
            <CheckCircle className="h-8 w-8 text-success-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h1>
          
          <p className="text-gray-600 mb-8">
            Your payment has been processed successfully. A confirmation email has been sent to the customer.
          </p>

          {paymentDetails && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8 text-left">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-medium text-gray-900">
                    {paymentDetails.transaction?.id?.slice(0, 8)}...
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Customer Email:</span>
                  <span className="font-medium text-gray-900">
                    {paymentDetails.session?.customer_email}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium text-gray-900">
                    ${paymentDetails.transaction ? (paymentDetails.transaction.amount / 100).toFixed(2) : 'N/A'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="status-badge status-success">
                    {paymentDetails.session?.payment_status || 'Completed'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium text-gray-900">
                    {paymentDetails.transaction ? 
                      new Date(paymentDetails.transaction.created_at).toLocaleDateString() : 
                      new Date().toLocaleDateString()
                    }
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full btn btn-primary flex items-center justify-center"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
            
            <button
              onClick={() => navigate('/transactions')}
              className="w-full btn btn-outline"
            >
              View Transactions
            </button>
            
            <button
              onClick={() => navigate('/payment')}
              className="w-full btn btn-secondary"
            >
              Create Another Payment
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

export default PaymentSuccess;
