# Full-Stack Authentication & Teachers Module - Frontend

This React application provides a complete authentication system with Login, Registration, and a fully functional Teachers CRUD Module.

## Features

### Authentication
- ✅ User Registration (Name, Email, Password)
- ✅ User Login with validation
- ✅ Protected Routes (requires authentication)
- ✅ Token-based authentication (localStorage)
- ✅ Automatic redirect to Teachers Module after login
- ✅ Logout functionality

### Teachers Module (CRUD Operations)
- ✅ View all teachers in a responsive grid layout
- ✅ View teacher details (Name, Email, Phone, Subject, Qualification, Joining Date, Status)
- ✅ Add new teacher with form validation
- ✅ Edit existing teacher information
- ✅ Delete teacher with confirmation dialog
- ✅ Active/Inactive status filtering
- ✅ Beautiful modern UI with gradient colors
- ✅ Mobile-responsive design

### Technical Features
- ✅ State management with React Context
- ✅ Axios interceptors for API calls with token injection
- ✅ Error handling and user feedback
- ✅ Form validation with React hooks
- ✅ Optimistic UI updates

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

The frontend expects the following API endpoints from the backend API running at `http://localhost:5103/api`:

### Base URL
```
http://localhost:5103/api
```

### Authentication Endpoints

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
  "userId": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "token": "base64encodedtoken",
  "message": "Registration successful"
}

Error Response (400 Bad Request):
{
  "message": "Email already exists"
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
  "userId": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "token": "base64encodedtoken",
  "message": "Login successful"
}

Error Response (401 Unauthorized):
{
  "message": "Invalid credentials"
}
```

### Teachers CRUD Endpoints

The API base URL is configured in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5103/api';
```

**Note**: The backend API must be running on port 5103 for the frontend to work properly.

## Prerequisites

Before running the frontend, ensure:

1. **Node.js** is installed (v16 or higher)
2. **Backend API** is running on `http://localhost:5103`
3. **PostgreSQL Database** is set up with Users and Teachers tables

## Installation & Setup
  {
    "id": 1,
    "name": "John Smith",
    "email": "john.smith@school.com",
    "phone": "+1234567890",
    "subject": "Mathematics",
    "qualification": "MSc Mathematics",
    "joiningDate": "2024-01-15T00:00:00",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00",
    "updatedAt": "2024-01-15T10:30:00"
  }
]
```

### 4. Get Teacher by ID
```
GET /api/teachers/{id}
Authorization: Bearer {token}

Expected Response (200 OK):
{
  "id": 1,
  "name": "John Smith",
  "email": "john.smith@school.com",
  "phone": "+1234567890",
  "subject": "Mathematics",
  "qualification": "MSc Mathematics",
  "joiningDate": "2024-01-15T00:00:00",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}

Error Response (404 Not Found):
{
  "message": "Teacher with ID {id} not found."
}
```

### 5. Create Teacher
```
POST /api/teachers
Authorization: Bearer {token}
Content-Type: application/json

Request Body:
{
  "name": "John Smith",
  "email": "john.smith@school.com",
  "phone": "+1234567890",
  "subject": "Mathematics",
  "qualification": "MSc Mathematics",
  "joiningDate": "2024-01-15",
  "isActive": true
}

Expected Response (201 Created):
{
  "id": 1,
  "name": "John Smith",
  "email": "john.smith@school.com",
  "phone": "+1234567890",
  "subject": "Mathematics",
  "qualification": "MSc Mathematics",
  "joiningDate": "2024-01-15T00:00:00",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

### 6. Update Teacher
```
PUT /api/teachers/{id}
Authorization: Bearer {token}
Content-Type: application/json

Request Body:
{
  "name": "John Smith",
  "email": "john.smith@school.com",
  "phone": "+1234567890",
  "subject": "Advanced Mathematics",
  "qualification": "PhD Mathematics",
  "joiningDate": "2024-01-15",
  "isActive": true
}

Expected Response (200 OK):
{
  "id": 1,
  "name": "John Smith",
  "email": "john.smith@school.com",
  "phone": "+1234567890",
  "subject": "Advanced Mathematics",
  "qualification": "PhD Mathematics",
  "joiningDate": "2024-01-15T00:00:00",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-03-16T14:20:00"
}

Error Response (404 Not Found):
{
  "message": "Teacher with ID {id} not found."
}
```

### 7. Delete Teacher
```
DELETE /api/teachers/{id}
Authorization: Bearer {token}

Expected Response (204 No Content)

Error Response (404 Not Found):
{
  "message": "Teacher with ID {id} not found."
}
```

## Installation & Setup

1. **Install dependencies**:
```bash
cd FrontEnd
npm install
```

2. **Ensure backend is running**:
```bash
# In a separate terminal, from the MyWebApi directory
cd MyWebApi
dotnet run
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Access the application**:
   - Frontend: http://localhost:5174
   - Backend API: http://localhost:5103
   - Swagger UI: http://localhost:5103/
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
- `/teachers` - Teachers CRUD Module (protected, requires authentication)

## Authentication Flow

1. User visits the app → redirected to `/login`
2. User can navigate to `/register` to create an account
3. On successful registration/login:
   - Token is stored in localStorage as `token`
   - User data is stored in localStorage as `user`
   - User is redirected to `/teachers`
4. Protected routes check for authentication:
   - If authenticated → show the page
   - If not authenticated → redirect to `/login`
5. Token is automatically added to all API requests via Axios interceptor
6. User can logout from the Teachers Module navbar

## Teachers Module Usage

### Viewing Teachers
- All teachers are displayed in a responsive grid layout
- Each card shows: Name, Email, Phone, Subject, Qualification, Joining Date, and Status
- Active/Inactive status is indicated with colored badges
- Empty state message when no teachers exist

### Adding a Teacher
1. Click the **"+ Add Teacher"** button
2. Fill in the form:
   - **Name** (required): Teacher's full name
   - **Email** (required): Unique email address
   - **Phone** (optional): Contact number
   - **Subject** (required): Teaching subject
   - **Qualification** (optional): Educational background
   - **Joining Date** (required): Date teacher joined
   - **Active** (checkbox): Current employment status
3. Click **"Create Teacher"** to save
4. Form validates all required fields before submission

### Editing a Teacher
1. Click the **"Edit"** button on any teacher card
2. Form pre-populates with existing data
3. Modify the fields as needed
4. Click **"Update Teacher"** to save changes
5. Click **"Cancel"** to discard changes

### Deleting a Teacher
1. Click the **"Delete"** button on any teacher card
2. Confirm deletion in the popup dialog
3. Teacher is permanently removed from the database

## Form Validation

### Registration Form
- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format
- **Password**: Required, minimum 6 characters
- **Confirm Password**: Must match password

### Login Form
- **Email**: Required, valid email format
- **Password**: Required

### Teacher Form
- **Name**: Required, max 100 characters
- **Email**: Required, valid email format, max 100 characters
- **Phone**: Optional, max 20 characters
- **Subject**: Required, max 100 characters
- **Qualification**: Optional, max 200 characters
- **Joining Date**: Required, valid date
- **Is Active**: Boolean checkbox (default: true)
- All fields (Name, Email, Password) are required
- Password must be at least 6 characters
- Password confirmation must match
- Email must be valid format

### Login Form
- Email and Password are required
- Validates credentials against backend API

## State Management

### AuthContext
Global authentication state using React Context API:
- `user`: Current user object (id, name, email)
- `token`: JWT authentication token
- `login(credentials)`: Login function
- `register(userData)`: Registration function
- `logout()`: Logout function and clear storage

### Local Component State
Teachers Module uses React hooks for:
- `teachers`: Array of all teachers
- `loading`: Loading state for API calls
- `error`: Error messages for user feedback
- `showForm`: Toggle form visibility
- `editingTeacher`: Currently editing teacher data
- `formData`: Form input values

## Quick Start Guide

### For Complete Setup (Clone and Use)

1. **Clone the repository** (or extract the files)

2. **Set up PostgreSQL Database**:
   ```bash
   # Login to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE "Delete";
   
   # Connect to database
   \c Delete
   
   # Create Users table
   CREATE TABLE "Users" (
       "Id" SERIAL PRIMARY KEY,
       "Name" VARCHAR(100) NOT NULL,
       "Email" VARCHAR(100) NOT NULL UNIQUE,
       "PasswordHash" VARCHAR(500) NOT NULL,
       "CreatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
   );
   
   # Create Teachers table
   CREATE TABLE "Teachers" (
       "Id" SERIAL PRIMARY KEY,
       "Name" VARCHAR(100) NOT NULL,
       "Email" VARCHAR(100) NOT NULL UNIQUE,
       "Phone" VARCHAR(20),
       "Subject" VARCHAR(100) NOT NULL,
       "Qualification" VARCHAR(200),
       "JoiningDate" TIMESTAMP NOT NULL,
       "IsActive" BOOLEAN NOT NULL DEFAULT true,
       "CreatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
       "UpdatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
   );
   ```

3. **Start Backend API**:
   ```bash
   # Navigate to backend directory
   cd MyWebApi
   
   # Restore dependencies (first time only)
   dotnet restore
   
   # Run the API
   dotnet run
   
   # API will be available at http://localhost:5103
   ```

4. **Start Frontend**:
   ```bash
   # Open new terminal
   # Navigate to frontend directory
   cd FrontEnd
   
   # Install dependencies (first time only)
   npm install
   
   # Start development server
   npm run dev
   
   # Frontend will be available at http://localhost:5174
   ```

5. **Test the Application**:
   - Open browser: http://localhost:5174
   - Register a new account
   - Log in with credentials
   - Start managing teachers!

## Technologies Used

- **React 18.2.0**: UI library
- **React Router DOM 6**: Client-side routing
- **Axios**: HTTP client for API calls
- **Vite 5.2.0**: Fast build tool and dev server
- **CSS3**: Modern styling with gradients and animations

## API Integration

All API calls are centralized in `src/services/api.js`:
- **authAPI**: Registration and login
- **teacherAPI**: CRUD operations for teachers
- Axios interceptor automatically adds authentication token to requests
- Error handling for failed requests

## Features Highlights

✨ **Modern UI Design**
- Gradient color scheme (Purple to Blue)
- Smooth animations and transitions
- Card-based layout for teachers
- Responsive grid system

✨ **User Experience**
- Loading states during API calls
- Error messages with clear feedback
- Form validation with helpful hints
- Confirmation dialogs for destructive actions
- Empty state messages when no data

✨ **Security**
- Token-based authentication
- Protected routes
- Automatic token injection in API calls
- Secure password handling (hashed on backend)

## Troubleshooting

### Backend not connecting
- Ensure PostgreSQL is running on port 5432
- Check database "Delete" exists
- Verify tables are created
- Confirm connection string in `appsettings.json`

### Frontend not loading
- Check if backend is running on port 5103
- Verify API base URL in `src/services/api.js`
- Clear browser localStorage and cookies
- Check browser console for errors

### API returns 401 Unauthorized
- Token may be expired or invalid
- Logout and login again
- Check if token is being sent in headers

## Production Deployment Notes

⚠️ **Security Improvements for Production**:
- Implement JWT with expiration and refresh tokens
- Use bcrypt or Argon2 for password hashing (not SHA256)
- Enable HTTPS for all communications
- Add rate limiting to prevent brute force attacks
- Implement CORS properly for specific origins
- Add input sanitization and validation
- Use environment variables for sensitive data
- Implement proper logging and monitoring

## Next Steps & Enhancements

- 🔄 Add pagination for large teacher lists
- 🔍 Implement search and filter functionality
- 📊 Add sorting options (by name, date, subject)
- 📱 Improve mobile responsiveness
- 🖼️ Add profile pictures for teachers
- 📧 Email verification for registration
- 🔑 Password reset functionality
- 👥 Multi-level user roles (Admin, Teacher, Student)
- 📝 Attendance tracking system
- 📚 Subject and class management

## Notes
