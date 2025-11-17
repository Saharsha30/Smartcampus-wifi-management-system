import React, { useState } from 'react';
import { FiArrowRight, FiLoader } from 'react-icons/fi'; 
import { useUserStore } from '../stores/useUserStore';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { loading, login } = useUserStore();

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
   let success =  await login(formData);


    if(success)
      navigate("/")
    
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Network Portal</h1>
        </div>

        <form onSubmit={handleSubmit}> {/* Corrected handler name */}
          {/* Email Input */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="admin@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password} // Removed redundant defaultValue
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••••" // Use placeholder for default text
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Forgot Password Link */}
          <div className="text-right mb-6">
            <a href="#" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Login Button with Spinner */}
          <button
            type="submit"
            disabled={loading} // Disable button when loading
            className="w-full bg-blue-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center justify-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed" // Added disabled styles
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin" /> {/* Spinner Icon */}
                Logging in...
              </>
            ) : (
              <>
                Log in
                <FiArrowRight />
              </>
            )}
          </button>

          {/* Support Text */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Contact your system supervisor for access.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;