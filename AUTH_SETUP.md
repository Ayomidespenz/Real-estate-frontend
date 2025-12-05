# Authentication Setup Guide

## Overview
This application uses a role-based authentication system where users can register as:
- **Tenant**: Browse properties, pay rent, submit maintenance requests
- **Landlord**: List properties, manage tenants, collect rent
- **Agent**: Manage multiple properties, connect with clients
- **Admin**: Full system access (backend only)

All roles use the same login system - the role is determined during registration.

## Current Implementation

### Frontend Components

1. **AuthModal** (`src/components/AuthModal.tsx`)
   - Unified login/registration modal
   - Role selection during registration
   - Form validation
   - Currently uses localStorage (temporary)

2. **AuthContext** (`src/contexts/AuthContext.tsx`)
   - Global authentication state management
   - User session handling
   - Login/Register/Logout functions

3. **Auth Service** (`src/services/authService.ts`)
   - API communication layer
   - Ready for backend integration
   - Token management

## Backend Integration (TODO)

### Required API Endpoints

```
POST /api/auth/register
Body: {
  fullName: string
  email: string
  phone: string
  password: string
  role: 'tenant' | 'landlord' | 'agent'
}
Response: {
  user: { id, email, name, role }
  token: string
}

POST /api/auth/login
Body: {
  email: string
  password: string
}
Response: {
  user: { id, email, name, role }
  token: string
}

POST /api/auth/logout
Headers: { Authorization: 'Bearer <token>' }

GET /api/auth/me
Headers: { Authorization: 'Bearer <token>' }
Response: { id, email, name, role }
```

### Database Schema

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  role ENUM('tenant', 'landlord', 'agent', 'admin') NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Setup Instructions

### 1. Environment Variables
Create a `.env` file:
```
VITE_API_URL=http://localhost:3000/api
```

### 2. Wrap App with AuthProvider
Update `src/main.tsx`:
```tsx
import { AuthProvider } from './contexts/AuthContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
```

### 3. Backend Setup
- Implement the API endpoints listed above
- Use JWT for token generation
- Hash passwords with bcrypt
- Implement role-based access control (RBAC)

### 4. Protected Routes
Add route protection based on authentication:
```tsx
import { Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/" />
}
```

## Current Flow

1. User clicks "Register as [Role]" button
2. AuthModal opens with role pre-selected
3. User fills in registration form
4. On submit:
   - Form data is validated
   - API call is made (currently simulated)
   - User data is stored in localStorage
   - User is redirected to dashboard

5. For login:
   - User clicks "Sign In"
   - Enters email and password
   - API validates credentials
   - Returns user data with role
   - Redirects to appropriate dashboard

## Security Notes

- **Current**: Using localStorage (NOT production-ready)
- **TODO**: Implement proper JWT token handling
- **TODO**: Add refresh token mechanism
- **TODO**: Implement CSRF protection
- **TODO**: Add rate limiting on login attempts
- **TODO**: Implement password reset functionality
- **TODO**: Add email verification

## Role-Based Dashboard Routing

After login, redirect users based on their role:
```tsx
const dashboardRoutes = {
  tenant: '/dashboard/tenant',
  landlord: '/dashboard/landlord',
  agent: '/dashboard/agent',
  admin: '/dashboard/admin'
}
```

## Next Steps

1. Set up backend API with the required endpoints
2. Replace localStorage with proper token management
3. Add AuthProvider to main.tsx
4. Implement protected routes
5. Add role-based dashboard routing
6. Implement password reset flow
7. Add email verification
8. Add social login (Google, Facebook)
