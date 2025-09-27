# Authentication Setup Guide

This project includes a complete authentication system built with React, TypeScript, and Supabase.

## Features

- ✅ Login and Signup forms with validation
- ✅ Password strength indicator
- ✅ Remember me functionality
- ✅ Forgot password reset
- ✅ Social login buttons (UI ready)
- ✅ Responsive design following design.json specifications
- ✅ TypeScript support
- ✅ CSS Modules for styling
- ✅ Protected routes
- ✅ Authentication context with React hooks

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in the root directory with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 2. Supabase Configuration

1. Go to your Supabase project dashboard
2. Navigate to Settings > API
3. Copy your Project URL and anon public key
4. Paste them into your `.env` file

### 3. Database Setup

The authentication will work out of the box with Supabase's built-in auth system. No additional database setup is required.

### 4. Running the Application

```bash
npm start
```

The application will be available at `http://localhost:3000`

## File Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Auth.tsx          # Main authentication component
│   │   └── Auth.module.css   # Authentication styles
│   ├── Dashboard.tsx         # Protected dashboard component
│   └── ProtectedRoute.tsx    # Route protection wrapper
├── contexts/
│   └── AuthContext.tsx       # Authentication context and hooks
├── lib/
│   └── supabase.ts           # Supabase client configuration
└── App.tsx                   # Main app with routing
```

## Usage

### Authentication Context

```tsx
import { useAuth } from './contexts/AuthContext'

function MyComponent() {
  const { user, signIn, signUp, signOut, loading } = useAuth()
  
  // Use authentication methods
}
```

### Protected Routes

```tsx
import ProtectedRoute from './components/ProtectedRoute'

<ProtectedRoute>
  <YourProtectedComponent />
</ProtectedRoute>
```

## Styling

The authentication component follows the design specifications from `design.json` with:
- Dark theme with green accent colors
- Gradient buttons
- Card-based layout
- Responsive design
- CSS Modules for scoped styling

## Social Login

Social login buttons are included in the UI but require additional Supabase configuration:
1. Enable providers in Supabase Auth settings
2. Configure OAuth apps with respective providers
3. Update the `handleSocialLogin` function in `Auth.tsx`

## Customization

You can customize the authentication flow by:
- Modifying validation rules in `Auth.tsx`
- Updating styles in `Auth.module.css`
- Adding additional user metadata in the signup process
- Implementing custom error handling
