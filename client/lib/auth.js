import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Server-side authentication helper
export async function getServerSideUser() {
  const cookieStore = cookies();
  const token = cookieStore.get('token')?.value;
  
  if (!token) {
    return null;
  }
  
  try {
    // Verify JWT token (you'll need to implement this)
    // const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // const user = await User.findById(decoded.id);
    // return user;
    
    // For now, return mock data
    return {
      id: '1',
      username: 'testuser',
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User'
    };
  } catch (error) {
    return null;
  }
}

// Require authentication for server components
export async function requireAuth() {
  const user = await getServerSideUser();
  
  if (!user) {
    redirect('/login');
  }
  
  return user;
}
