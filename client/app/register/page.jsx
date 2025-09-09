"use client";
import { useState, useEffect, useContext } from 'react';
import { authService } from '../../services/authService';
import { useRouter } from 'next/navigation';
import { showToast } from '../../lib/toast';
import { Spin } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { Context } from '../../context';

export default function Register() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  });
  const [loading, setLoading] = useState(false);
  const { state, dispatch } = useContext(Context);
  const { user } = state;
  
  const [error, setError] = useState('');

  useEffect(() => {
    if(user !== null) router.push('/')
  }, [user]);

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
      const response = await authService.register(formData);
      // clear the form
      setFormData({
        username: '',
        email: '',
        password: '',
        firstName: '',
        lastName: ''
      });

      // redirect to login page
      router.push('/login');
      showToast('success', 'Registration successful! Please login with your credentials.');
      
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = error.message || 'Registration failed. Please try again.';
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
          <h2 className="text-center mb-4">Register</h2>
          
          
          
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="form-group mb-3">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                className="form-control"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            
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
              disabled={loading || !formData.username || !formData.email || !formData.password || !formData.firstName || !formData.lastName}
            >
              {loading ? (
                <>
                  <SyncOutlined spin />
                </>
              ) : (
                'Register'
              )}
            </button>
            <div className="text-center mt-3"> Already have an account? <Link href="/login">Login</Link> </div>
          </form>
        </div>
      </div>
    </>
  );
}
