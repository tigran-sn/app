import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from '@/components/App'
import { Home, Login, SignUp, Dashboard, NotFound } from '@/pages'
import { ProtectedRoute, PublicOnlyRoute } from '@/components/RouteGuards'

// ===================================
// ROUTE DEFINITIONS
// ===================================

// Main application routes
const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
        metadata: {
          title: 'Home - React Learning',
          description: 'Welcome to your React learning journey',
          requiresAuth: false
        }
      },
      {
        path: 'login',
        element: (
          <PublicOnlyRoute>
            <Login />
          </PublicOnlyRoute>
        ),
        metadata: {
          title: 'Login - React Learning',
          description: 'Sign in to your account',
          requiresAuth: false
        }
      },
      {
        path: 'signup',
        element: (
          <PublicOnlyRoute>
            <SignUp />
          </PublicOnlyRoute>
        ),
        metadata: {
          title: 'Sign Up - React Learning',
          description: 'Create your account to start learning',
          requiresAuth: false
        }
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
        metadata: {
          title: 'Dashboard - React Learning',
          description: 'Your personal dashboard',
          requiresAuth: true
        }
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute>
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <h1>👤 User Profile</h1>
              <p>This is a protected profile page for testing redirects.</p>
              <p>If you can see this, you're successfully authenticated!</p>
            </div>
          </ProtectedRoute>
        ),
        metadata: {
          title: 'Profile - React Learning',
          description: 'User profile page (protected)',
          requiresAuth: true
        }
      },
      {
        path: 'home',
        element: <Navigate to="/" replace />,
        metadata: {
          title: 'Home Redirect',
          description: 'Redirects to home page',
          requiresAuth: false
        }
      }
    ]
  },
  {
    // Catch-all route for 404 errors
    path: '*',
    element: <NotFound />,
    metadata: {
      title: '404 - Page Not Found',
      description: 'The page you are looking for does not exist'
    }
  }
]

// ===================================
// ROUTER CONFIGURATION
// ===================================

// Create the router instance
export const router = createBrowserRouter(routes)

// Export route paths as constants
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile'
}

// Export route metadata for use in components
export const getRouteMetadata = (path) => {
  const findMetadata = (routes) => {
    for (const route of routes) {
      if (route.path === path || (route.index && path === '/')) {
        return route.metadata
      }
      if (route.children) {
        const childMetadata = findMetadata(route.children)
        if (childMetadata) return childMetadata
      }
    }
    return undefined
  }
  
  return findMetadata(routes)
} 