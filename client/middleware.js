import { NextResponse } from 'next/server';
import { createMiddlewareAxios } from './lib/axiosMiddleware.js';

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Define protected routes
  const protectedRoutes = ['/dashboard', '/profile', '/admin', '/'];
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  
  // If it's not a protected route, allow access
  if (!isProtectedRoute) {
    console.log('Route not protected, allowing access');
    return NextResponse.next();
  }
  
  try {
    // Create axios instance for middleware with cookies
    const api = createMiddlewareAxios(request.headers.get('cookie') || '');

    // Call the /me endpoint to check authentication
    const response = await api.get('/me');
    
    if (response.data.success) {
      // User is authenticated, allow access
      return NextResponse.next();
    } else {
      // User is not authenticated, redirect to login
      return NextResponse.redirect(new URL('/login', request.url));
    }
  } catch (error) {
    console.error('Middleware auth check failed:', error);
    // On error, redirect to login for safety
    return NextResponse.redirect(new URL('/login', request.url));
  }
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/admin/:path*'
  ]
};