"use client";
import { useContext } from 'react';
import { Context } from '../context';

export default function Home() {
  const { state } = useContext(Context);
  const { user } = state;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2>Welcome to E-Commerce App</h2>
            </div>
            <div className="card-body">
              <div>
                <h4>Hello, {user && user.firstName} {user && user.lastName}!</h4>
                <p>You are successfully logged in.</p>
                <a href="/dashboard" className="btn btn-primary">Go to Dashboard</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
