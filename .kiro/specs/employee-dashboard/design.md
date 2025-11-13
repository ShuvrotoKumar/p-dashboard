# Design Document

## Overview

The Employee Dashboard is a full-stack web application built with a modern tech stack. The frontend uses Next.js 14 with App Router, Redux Toolkit for state management, and Tailwind CSS for styling. The backend is an Express.js REST API with JWT authentication. The architecture follows a clear separation between client and server, with the frontend consuming the backend API.

## Architecture

### System Architecture

```mermaid
graph TB
    Client[Next.js Frontend]
    API[Express.js Backend]
    DB[(Database)]
    Auth[JWT Auth Middleware]
    
    Client -->|HTTP/REST| API
    API -->|Validates| Auth
    Auth -->|Authorized| API
    API -->|CRUD| DB
```

### Technology Stack

**Frontend:**
- Next.js 14 (App Router)
- React 18
- Redux Toolkit + RTK Query
- TypeScript
- Tailwind CSS
- Axios for API calls

**Backend:**
- Express.js
- Node.js
- JWT for authentication
- bcrypt for password hashing
- CORS middleware
- Express Validator

**Development Tools:**
- Postman (API testing and documentation)
- ESLint + Prettier

## Components and Interfaces

### Frontend Architecture


#### Page Structure

```
app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx          # Login page
│   └── layout.tsx             # Auth layout (no sidebar)
├── (dashboard)/
│   ├── layout.tsx             # Dashboard layout (with sidebar, header)
│   ├── page.tsx               # Dashboard home
│   ├── employees/
│   │   ├── page.tsx           # Employee list (admin only)
│   │   ├── [id]/
│   │   │   └── page.tsx       # Employee detail/edit
│   │   └── new/
│   │       └── page.tsx       # Create employee (admin only)
│   └── profile/
│       └── page.tsx           # User profile
└── api/                       # API route handlers (optional proxy)
```

#### Component Structure

**Layout Components:**
- `Sidebar`: Navigation menu with role-based links
- `Header`: Top bar with user info and logout
- `ProtectedRoute`: HOC for authentication checks

**Feature Components:**
- `EmployeeTable`: Paginated table with search/filter
- `EmployeeForm`: Create/edit employee form with validation
- `EmployeeCard`: Display employee summary
- `DashboardStats`: Statistics cards for dashboard home
- `SearchBar`: Search input with debouncing
- `FilterPanel`: Department/role filter controls

**UI Components:**
- `Button`, `Input`, `Select`, `Modal`, `Alert`, `LoadingSpinner`


#### Redux Store Structure

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    isAuthenticated: boolean,
    loading: boolean,
    error: string | null
  },
  employees: {
    list: Employee[],
    currentEmployee: Employee | null,
    loading: boolean,
    error: string | null,
    pagination: {
      page: number,
      limit: number,
      total: number
    },
    filters: {
      search: string,
      department: string,
      role: string
    }
  }
}
```

**Redux Slices:**
- `authSlice`: Authentication state and actions
- `employeesSlice`: Employee data and list management

**RTK Query API:**
- `apiSlice`: Defines all API endpoints with automatic caching
  - `login`, `logout`, `getProfile`
  - `getEmployees`, `getEmployeeById`, `createEmployee`, `updateEmployee`, `deleteEmployee`

### Backend Architecture

#### API Structure

```
src/
├── server.js                  # Express app entry point
├── config/
│   ├── db.js                  # Database configuration
│   └── env.js                 # Environment variables
├── middleware/
│   ├── auth.js                # JWT authentication middleware
│   ├── errorHandler.js        # Global error handler
│   └── validateRequest.js     # Request validation middleware
├── routes/
│   ├── auth.routes.js         # Authentication routes
│   └── employee.routes.js     # Employee CRUD routes
├── controllers/
│   ├── auth.controller.js     # Auth logic
│   └── employee.controller.js # Employee logic
├── models/
│   ├── User.js                # User model/schema
│   └── Employee.js            # Employee model/schema
└── utils/
    ├── jwt.js                 # JWT helper functions
    └── validators.js          # Validation schemas
```


#### API Endpoints

**Authentication:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration (admin only)
- `GET /api/auth/profile` - Get current user profile
- `POST /api/auth/logout` - User logout

**Employees:**
- `GET /api/employees` - Get all employees (with pagination, search, filter)
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee (admin only)
- `PUT /api/employees/:id` - Update employee (admin only)
- `DELETE /api/employees/:id` - Delete employee (admin only)

**Middleware Flow:**
```
Request → CORS → Body Parser → Auth Middleware → Route Handler → Response
                                      ↓
                                 Validate JWT
                                 Check Role
```

## Data Models

### User Model

```typescript
interface User {
  id: string;
  email: string;
  password: string; // hashed
  role: 'admin' | 'user';
  employeeId: string; // reference to Employee
  createdAt: Date;
  updatedAt: Date;
}
```

### Employee Model

```typescript
interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  salary: number;
  hireDate: Date;
  status: 'active' | 'inactive';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  createdAt: Date;
  updatedAt: Date;
}
```


### Database Schema

For initial implementation, we'll use in-memory storage (JavaScript arrays) with the option to migrate to MongoDB or PostgreSQL later.

**Storage Structure:**
```javascript
const users = [];      // User records
const employees = [];  // Employee records
```

**Data Relationships:**
- One User → One Employee (via employeeId)
- Users have roles that determine access permissions

## Error Handling

### Frontend Error Handling

**Strategy:**
1. RTK Query automatically handles API errors and stores them in state
2. Components display error messages from Redux state
3. Error boundaries catch React component errors
4. Toast notifications for user feedback

**Error Types:**
- Network errors: "Unable to connect to server"
- Authentication errors: Redirect to login
- Validation errors: Display inline on forms
- Authorization errors: "You don't have permission"
- Server errors: "Something went wrong, please try again"

### Backend Error Handling

**Error Response Format:**
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "details": {}
  }
}
```

**Error Categories:**
- 400 Bad Request: Validation errors
- 401 Unauthorized: Missing or invalid token
- 403 Forbidden: Insufficient permissions
- 404 Not Found: Resource doesn't exist
- 500 Internal Server Error: Server-side errors

**Global Error Handler:**
```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: {
      message: err.message || 'Internal server error',
      code: err.code || 'INTERNAL_ERROR'
    }
  });
});
```


## Testing Strategy

### Frontend Testing

**Unit Tests:**
- Redux slices and reducers
- Utility functions
- Form validation logic

**Component Tests:**
- Test components in isolation
- Mock Redux store and API calls
- Verify user interactions

**Integration Tests:**
- Test complete user flows
- Authentication flow
- Employee CRUD operations

**Tools:** Jest, React Testing Library

### Backend Testing

**Unit Tests:**
- Controller functions
- Middleware logic
- Validation functions

**Integration Tests:**
- API endpoint testing
- Authentication flow
- Database operations

**Tools:** Jest, Supertest

### Postman Testing

**Collection Structure:**
- Authentication folder (login, register, profile)
- Employees folder (CRUD operations)
- Environment variables for base URL and tokens
- Pre-request scripts for token management
- Test scripts for response validation

**Test Scenarios:**
- Successful requests with valid data
- Error cases with invalid data
- Authorization checks
- Pagination and filtering

## Security Considerations

**Authentication:**
- JWT tokens with expiration
- Secure password hashing with bcrypt (10 rounds)
- HTTP-only cookies for token storage (optional)

**Authorization:**
- Role-based access control (RBAC)
- Middleware checks on protected routes
- Frontend route guards

**Data Validation:**
- Input sanitization on backend
- Request validation with express-validator
- Type checking with TypeScript on frontend

**CORS:**
- Whitelist frontend origin
- Credentials support for cookies

**Environment Variables:**
- Store sensitive data (JWT secret, DB credentials)
- Never commit .env files


## Implementation Notes

### Project Setup

**Frontend (Next.js):**
```bash
npx create-next-app@latest employee-dashboard-frontend
# Select: TypeScript, Tailwind CSS, App Router
npm install @reduxjs/toolkit react-redux axios
```

**Backend (Express):**
```bash
mkdir employee-dashboard-backend
cd employee-dashboard-backend
npm init -y
npm install express cors dotenv bcryptjs jsonwebtoken express-validator
npm install -D nodemon
```

### Development Workflow

1. Start backend server: `npm run dev` (port 5000)
2. Start frontend: `npm run dev` (port 3000)
3. Use Postman to test API endpoints
4. Frontend makes requests to `http://localhost:5000/api`

### State Management Flow

```mermaid
sequenceDiagram
    participant C as Component
    participant R as Redux Store
    participant A as RTK Query
    participant B as Backend API
    
    C->>A: Trigger API call
    A->>R: Set loading state
    A->>B: HTTP Request
    B->>A: Response
    A->>R: Update state with data
    R->>C: Re-render with new data
```

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    
    U->>F: Enter credentials
    F->>B: POST /api/auth/login
    B->>B: Validate credentials
    B->>B: Generate JWT
    B->>F: Return token + user data
    F->>F: Store token in Redux + localStorage
    F->>U: Redirect to dashboard
    
    Note over F,B: Subsequent requests include token in Authorization header
```

### Deployment Considerations

**Frontend:**
- Deploy to Vercel (optimized for Next.js)
- Environment variables for API URL

**Backend:**
- Deploy to Railway, Render, or Heroku
- Set environment variables
- Configure CORS for production domain

**Database:**
- Migrate from in-memory to MongoDB Atlas or PostgreSQL
- Update connection configuration
