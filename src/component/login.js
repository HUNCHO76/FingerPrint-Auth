import React, { useState } from 'react';
import axios from 'axios';
// import { initDevice, captureFingerprint } from '../services/mantra';
import { useNavigate } from 'react-router-dom';

const BiometricLogin = () => {
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setIsLoading(true);
    setStatus({ type: '', message: '' });
    try {
      // Call Mantra RD service
      const response = await fetch('http://localhost:8005/rd/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/xml' },
        body: '<PidOptions><Opts fCount="1" format="0" pidVer="2.0" timeout="10000" /></PidOptions>',
      });
      const text = await response.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(text, 'text/xml');
      const pidData = xmlDoc.getElementsByTagName('PidData')[0]?.textContent || '';

      if (!pidData) throw new Error('No fingerprint data captured');

      // Send to Laravel backend
      const token = localStorage.getItem('token');
      const apiResponse = await axios.post(
        'http://localhost:8000/api/biometric/register',
        { fingerprint_template: pidData },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStatus({ type: 'success', message: apiResponse.data.message || 'Login successful!' });
      setIsLoading(false);
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || err.message || 'Failed to capture or register fingerprint' });
      setIsLoading(false);
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Secure Fingerprint Login</h1>
          <p className="text-blue-200 mt-1">Your identity, your access</p>
        </div>
        
        <div className="p-8 flex flex-col items-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 bg-blue-100 rounded-full animate-ping opacity-20"></div>
            </div>
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className={`relative z-10 w-40 h-40 rounded-full flex items-center justify-center shadow-xl ${
                isLoading
                  ? 'bg-blue-500'
                  : 'bg-gradient-to-br from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600'
              } transition-all duration-300 transform hover:scale-105 focus:outline-none`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-20 w-20 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                />
              </svg>
            </button>
          </div>
          
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {isLoading ? 'Verifying your identity...' : 'Touch to Authenticate'}
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Place your registered finger on the fingerprint scanner to access your account
          </p>
          
          {status.message && (
            <div className={`w-full rounded-lg p-4 mb-6 ${
              status.type === 'success' 
                ? 'bg-green-100 text-green-800' 
                : status.type === 'error'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
            }`}>
              {status.message}
            </div>
          )}
          
          <div className="w-full border-t pt-6 text-center">
            <p className="text-gray-600">
              Trouble scanning? 
              <a href="/help" className="text-blue-600 font-medium ml-1 hover:underline">
                Get help
              </a>
            </p>
          </div>
        </div>
        
        <div className="bg-gray-50 px-6 py-4 text-center border-t">
          <p className="text-gray-600 text-sm">
            Don't have an account? 
            <a href="/register" className="text-blue-600 font-medium ml-1 hover:underline">
              Register now
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BiometricLogin;