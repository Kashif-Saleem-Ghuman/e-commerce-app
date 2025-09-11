"use client";
import { useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Context } from '../context';
import { authService } from '../services/authService';

const AuthGuard = ({ children, publicRoutes = [] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { state, dispatch } = useContext(Context);
  const { user } = state;

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        // Check if current route is public
        const isPublicRoute = publicRoutes.some(route => 
          pathname === route || pathname.startsWith(route + '/')
        );

        if (isPublicRoute) {
          // If it's a public route, allow access
          setLoading(false);
          return;
        }

        // For protected routes, check authentication
        if (user) {
          // User is in context, verify with server
          try {
            const response = await authService.validateToken();
            if (response.success) {
              setIsAuthenticated(true);
              setLoading(false);
            } else {
              // Server says user is not valid, clear context and redirect
              dispatch({ type: 'LOGOUT' });
              router.push('/login');
            }
          } catch (error) {
            console.error('Auth verification failed:', error);
            // Server verification failed, clear context and redirect
            dispatch({ type: 'LOGOUT' });
            router.push('/login');
          }
        } else {
          // No user in context, redirect to login
          router.push('/login');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuthentication();
  }, [user, pathname, router, dispatch, publicRoutes]);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // If it's a public route or user is authenticated, render children
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );

  if (isPublicRoute || isAuthenticated) {
    return children;
  }

  // This shouldn't render as we redirect to login above, but just in case
  return null;
};

export default AuthGuard;
