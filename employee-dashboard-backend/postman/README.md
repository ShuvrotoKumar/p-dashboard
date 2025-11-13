# Employee Dashboard API - Postman Collection

## Overview
This Postman collection contains all API endpoints for the Employee Dashboard application, including authentication and employee management operations.

## Setup Instructions

1. **Import Collection**
   - Open Postman
   - Click "Import" button
   - Select `Employee-Dashboard-API.postman_collection.json`

2. **Configure Variables**
   - The collection uses two variables:
     - `baseUrl`: Default is `http://localhost:5000/api`
     - `authToken`: Automatically set after successful login

3. **Start the Backend Server**
   ```bash
   cd employee-dashboard-backend
   npm run dev
   ```

## Usage

### Authentication Flow

1. **Login First**
   - Run the "Login" request in the Authentication folder
   - The auth token will be automatically saved to the collection variable
   - All subsequent requests will use this token

2. **Test Credentials**
   - You'll need to create seed data first (see Task 18)
   - Default admin: `admin@example.com` / `admin123`

### API Endpoints

#### Authentication
- **POST** `/auth/login` - Login with email and password
- **POST** `/auth/register` - Register new user (admin only)
- **GET** `/auth/profile` - Get current user profile

#### Employees
- **GET** `/employees` - Get all employees (with pagination, search, filter)
- **GET** `/employees/:id` - Get employee by ID
- **POST** `/employees` - Create new employee (admin only)
- **PUT** `/employees/:id` - Update employee (admin only)
- **DELETE** `/employees/:id` - Delete employee (admin only)

### Query Parameters for Get All Employees

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search by name, email, or ID
- `department` - Filter by department
- `role` - Filter by role

### Test Scripts

Each request includes test scripts that:
- Verify response status codes
- Validate response structure
- Check for required fields
- Automatically save auth token (for login)

## Notes

- All employee endpoints require authentication
- Create, Update, and Delete operations require admin role
- The auth token is automatically included in requests via Bearer token authentication
