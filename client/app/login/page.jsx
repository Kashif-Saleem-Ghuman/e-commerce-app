"use client";
import { useState, useContext, useEffect } from 'react';
import { authService } from '../../services/authService';
import { useRouter, useSearchParams } from 'next/navigation';
import { showToast } from '../../lib/toast';
import { Spin } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { Context } from '../../context';

export default function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // access the context 
  const {state, dispatch } = useContext(Context);
  const { user } = state;
  console.log("User>>>>>>>>>:", user);

  // AuthGuard handles redirects, no need for client-side redirect here

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('Starting login process...');
      const response = await authService.login(formData);
      console.log('Login response:', response);

      // dispatch the login action
      dispatch({ type: 'LOGIN', payload: response.user });
      console.log('User dispatched to context:', response.user);
      
      // clear the form
      setFormData({
        email: '',
        password: ''
      });

      // Add a small delay to ensure cookies are set
      setTimeout(() => {
        console.log('Redirecting to:', redirectTo);
        router.push(redirectTo);
        showToast('success', 'Login successful!');
      }, 100);
      
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.message || 'Login failed. Please try again.';
      setError(errorMessage);
      showToast('error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center mt-5">
        <div className="card shadow p-4 rounded" style={{ width: '500px' }}>
          <h2 className="text-center mb-4">Login</h2>
          
          
          
          <form onSubmit={handleSubmit}>            
            <div className="form-group mb-3">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group mb-3">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary w-100"
              disabled={loading || !formData.email || !formData.password}
            >
              {loading ? (
                <>
                  <SyncOutlined spin />
                </>
              ) : (
                'Login'
              )}
            </button>
            <div className="text-center mt-3"> Don't have an account? <Link href="/register">Register</Link> </div>
          </form>
        </div>
      </div>
    </>
  );
}
