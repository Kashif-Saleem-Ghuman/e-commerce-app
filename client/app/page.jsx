"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '../services/authService';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await authService.getCurrentUser();
        setUser(response.data.user);
      } catch (error) {
        console.log('User not authenticated, redirecting to login');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2>Welcome to E-Commerce App</h2>
            </div>
            <div className="card-body">
              {user ? (
                <div>
                  <h4>Hello, {user.firstName} {user.lastName}!</h4>
                  <p>You are successfully logged in.</p>
                  <a href="/dashboard" className="btn btn-primary">Go to Dashboard</a>
                </div>
              ) : (
                <div>
                  <p>Please log in to continue.</p>
                  <a href="/login" className="btn btn-primary">Login</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
