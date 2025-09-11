import { requireAuth } from '../../lib/auth';

// This is a Server Component (no "use client")
export default async function Dashboard() {
  // This will redirect to /login if not authenticated
  const user = await requireAuth();
  
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2>Dashboard</h2>
            </div>
            <div className="card-body">
              <div>
                <h4>Welcome, {user.firstName} {user.lastName}!</h4>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}