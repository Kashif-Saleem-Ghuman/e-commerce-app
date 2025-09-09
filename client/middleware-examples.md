# Next.js Middleware for Route Protection

## Why Middleware is Better Than Client-Side Protection

### ✅ **Advantages of Middleware:**
1. **Server-Side Execution**: Runs on the edge before the page loads
2. **Better Security**: Can't be bypassed by disabling JavaScript
3. **Performance**: Faster than client-side checks
4. **SEO Friendly**: Proper redirects for search engines
5. **Edge Runtime**: Runs closer to users globally

### ❌ **Problems with Client-Side Protection:**
1. **Security Risk**: Can be bypassed by disabling JavaScript
2. **Flickering**: Users see protected content briefly before redirect
3. **SEO Issues**: Search engines might index protected content
4. **Performance**: Slower due to client-side execution

## Current Implementation

### 1. **Middleware Configuration** (`middleware.js`)
```javascript
import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('token')?.value
  
  const publicRoutes = ['/login', '/register']
  const protectedRoutes = ['/']
  
  const isPublicRoute = publicRoutes.includes(pathname)
  const isProtectedRoute = protectedRoutes.includes(pathname)
  
  // Redirect unauthenticated users to login
  if (!token && isProtectedRoute) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }
  
  // Redirect authenticated users away from auth pages
  if (token && isPublicRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
```

### 2. **Server-Side Cookie Management** (`server/utils/auth.js`)
```javascript
export const storeToken = (res, token) => {
    res.cookie('token', token, {
        httpOnly: true,  // Prevents client-side access
        secure: process.env.NODE_ENV !== 'development',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
};

// In login controller
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
storeToken(res, token); // Server sets the cookie

// In logout controller  
res.clearCookie('token'); // Server clears the cookie
```

## Advanced Middleware Examples

### 1. **Role-Based Access Control**
```javascript
export function middleware(request) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('token')?.value
  const userRole = request.cookies.get('userRole')?.value
  
  // Admin routes
  if (pathname.startsWith('/admin') && userRole !== 'admin') {
    return NextResponse.redirect(new URL('/unauthorized', request.url))
  }
  
  // User routes
  if (pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  return NextResponse.next()
}
```

### 2. **API Route Protection**
```javascript
export function middleware(request) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('token')?.value
  
  // Protect API routes
  if (pathname.startsWith('/api/protected')) {
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }
  
  return NextResponse.next()
}
```

### 3. **Multi-Tenant Applications**
```javascript
export function middleware(request) {
  const { pathname } = request.nextUrl
  const tenant = request.cookies.get('tenant')?.value
  
  // Redirect to tenant selection if no tenant
  if (!tenant && !pathname.startsWith('/select-tenant')) {
    return NextResponse.redirect(new URL('/select-tenant', request.url))
  }
  
  return NextResponse.next()
}
```

### 4. **Geographic Restrictions**
```javascript
export function middleware(request) {
  const { pathname } = request.nextUrl
  const country = request.geo?.country
  
  // Block access from certain countries
  if (['CN', 'RU'].includes(country)) {
    return NextResponse.redirect(new URL('/blocked', request.url))
  }
  
  return NextResponse.next()
}
```

## Best Practices

1. **Use HTTP-Only Cookies**: For sensitive tokens
2. **Set Proper Cookie Attributes**: `secure`, `samesite`, `httponly`
3. **Handle Edge Cases**: Network failures, token expiration
4. **Log Security Events**: For monitoring and debugging
5. **Test Thoroughly**: Different scenarios and edge cases

## Migration from Client-Side Protection

1. **Remove** client-side route protection components
2. **Implement** middleware-based protection
3. **Update** authentication service to use cookies
4. **Test** all authentication flows
5. **Monitor** for any issues

This approach provides much better security and user experience compared to client-side route protection.
