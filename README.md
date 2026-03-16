# Authentication Module - Frontend

This React application provides a complete authentication system with Login, Registration, and a protected Teachers Module.

## Features

- ✅ User Registration (Name, Email, Password)
- ✅ User Login with validation
- ✅ Protected Routes (requires authentication)
- ✅ Automatic redirect to Teachers Module after login
- ✅ State management with React Context
- ✅ Token-based authentication (localStorage)
- ✅ Axios interceptors for API calls

## Project Structure

```
src/
├── components/
│   └── ProtectedRoute.jsx       # Protected route wrapper
├── context/
│   └── AuthContext.jsx          # Authentication state management
├── pages/
│   ├── Login.jsx                # Login page
│   ├── Register.jsx             # Registration page
│   ├── Teachers.jsx             # Teachers Module (protected)
│   ├── Auth.css                 # Login/Register styling
│   └── Teachers.css             # Teachers Module styling
├── services/
│   └── api.js                   # API configuration and calls
├── App.jsx                      # Main app with routing
└── main.jsx                     # Entry point
```

## Required .NET Core API Endpoints

The frontend expects the following API endpoints. Please implement these in your .NET Core backend:

### Base URL
```
http://localhost:5000/api
```

### 1. Register Endpoint
```
POST /api/auth/register
Content-Type: application/json

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Expected Response (200 OK):
{
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

Error Response (400 Bad Request):
{
  "message": "Email already exists" // or other error message
}
```

### 2. Login Endpoint
```
POST /api/auth/login
Content-Type: application/json

Request Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Expected Response (200 OK):
{
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

Error Response (401 Unauthorized):
{
  "message": "Invalid credentials"
}
```

## Configuration

Update the API base URL in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api'; // Change this to your API URL
```

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. The app will be available at: http://localhost:5173

## Routes

- `/` - Redirects to `/login`
- `/login` - Login page
- `/register` - Registration page
- `/teachers` - Teachers Module (protected, requires authentication)

## Authentication Flow

1. User visits the app → redirected to `/login`
2. User can navigate to `/register` to create an account
3. On successful registration/login:
   - Token is stored in localStorage
   - User data is stored in localStorage
   - User is redirected to `/teachers`
4. Protected routes check for authentication:
   - If authenticated → show the page
   - If not authenticated → redirect to `/login`
5. User can logout from the Teachers Module

## Token Management

The app uses JWT tokens for authentication:
- Token is stored in localStorage as `token`
- Token is automatically added to all API requests via Axios interceptor
- Token format in headers: `Authorization: Bearer <token>`

## Form Validation

### Registration Form
- All fields (Name, Email, Password) are required
- Password must be at least 6 characters
- Password confirmation must match
- Email must be valid format

### Login Form
- Email and Password are required
- Validates credentials against backend API

## State Management

Uses React Context API (`AuthContext`) for:
- User authentication state
- Login function
- Register function
- Logout function
- Loading state

## Next Steps

1. Implement the .NET Core API endpoints as specified above
2. Update the API base URL in `src/services/api.js`
3. Test the authentication flow
4. Add more features to the Teachers Module
5. Implement additional security measures (refresh tokens, password reset, etc.)

## Technologies Used

- React 18
- React Router DOM 6
- Axios
- Vite
- CSS3

## Notes

- The Teachers Module is currently a placeholder. You can extend it with CRUD operations for teachers.
- Error handling is implemented for both registration and login.
- The design is responsive and modern with gradient backgrounds.
- All authentication state is managed through React Context.
