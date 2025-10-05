# Authentication System Documentation

## Overview
The Sentinels application implements a comprehensive login and signup system designed to collect user data for SMS alerts and personalization.

## Features Implemented

### 1. User Registration (Signup)
- **Full Name**: Required field for personalization
- **Phone Number**: Mandatory 10-digit number for SMS alerts
- **City/Location**: Required for location-based shelter recommendations and alerts
- **Role Selection**: 
  - User (General Public / Workers)
  - Admin (Authorities/NGOs)
- **Form Validation**: Client-side validation with error messages
- **Loading States**: Visual feedback during account creation

### 2. User Login
- **Phone Number Authentication**: Simple phone-based login
- **Remember Me**: Option to persist login session
- **Forgot Password**: Password reset functionality (placeholder for SMS-based reset)
- **Loading States**: Visual feedback during login process
- **Error Handling**: Comprehensive error messages

### 3. Authentication Context
- **Persistent Sessions**: User data stored in localStorage
- **Role-based Access**: Admin and User role differentiation
- **Profile Management**: Update user information
- **Session Management**: Automatic login/logout handling

### 4. API Integration
- **Mock API Service**: Ready for backend integration
- **Error Handling**: Comprehensive error management
- **Loading States**: Proper async handling
- **Extensible Design**: Easy to connect to real backend

## File Structure

```
src/
├── context/
│   └── AuthContext.jsx          # Authentication state management
├── pages/
│   ├── Login.jsx                # Login form component
│   └── Signup.jsx               # Registration form component
├── routes/
│   └── ProtectedRoute.jsx       # Route protection wrapper
└── services/
    └── api.js                   # API service layer
```

## Usage Examples

### Login Flow
1. User enters phone number
2. System validates phone number format
3. API call to authenticate user
4. User data stored in context
5. Redirect to Home page

### Signup Flow
1. User fills registration form
2. Client-side validation
3. API call to create account
4. User data stored in context
5. Redirect to Home page

### Protected Routes
```jsx
<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
<Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
```

## API Endpoints (Mock Implementation)

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/forgot-password` - Password reset
- `PUT /auth/profile/:id` - Update profile

## Data Structure

### User Object
```javascript
{
  id: "uuid",
  fullName: "string",
  phone: "string",
  city: "string",
  role: "user" | "admin",
  subscribedToSms: true,
  createdAt: "ISO string",
  lastLoginAt: "ISO string",
  updatedAt: "ISO string"
}
```

## Security Considerations

1. **Phone Number Validation**: 10-digit validation
2. **Role-based Access**: Admin routes protected
3. **Session Management**: Secure localStorage usage
4. **Input Sanitization**: Form validation and sanitization

## Future Enhancements

1. **Backend Integration**: Replace mock API with real backend
2. **SMS Verification**: Add phone number verification
3. **Password System**: Implement password-based authentication
4. **Two-Factor Authentication**: Add 2FA for admin users
5. **Social Login**: Add Google/Facebook login options

## Testing

The authentication system can be tested by:
1. Starting the development server: `npm run dev`
2. Navigating to `/signup` to create a new account
3. Navigating to `/login` to test login functionality
4. Testing protected routes like `/profile` and `/admin`

## Environment Variables

Add to `.env` file for backend integration:
```
VITE_API_URL=http://localhost:3001/api
```
