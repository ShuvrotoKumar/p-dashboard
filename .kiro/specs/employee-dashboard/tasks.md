# Implementation Plan

- [x] 1. Set up backend Express.js project structure



  - Initialize Node.js project with package.json
  - Install dependencies: express, cors, dotenv, bcryptjs, jsonwebtoken, express-validator, nodemon
  - Create folder structure: src/config, src/middleware, src/routes, src/controllers, src/models, src/utils
  - Configure nodemon for development with npm scripts
  - Create .env file with JWT_SECRET and PORT variables
  - _Requirements: 4.1, 4.2, 4.3_

- [x] 2. Implement backend authentication system


  - [x] 2.1 Create User and Employee data models


    - Define User interface/class with id, email, password, role, employeeId fields
    - Define Employee interface/class with all required fields (name, email, department, role, etc.)
    - Create in-memory storage arrays for users and employees
    - _Requirements: 2.1, 2.2_
  
  - [x] 2.2 Build JWT utility functions


    - Create generateToken function that creates JWT with user payload
    - Create verifyToken function that validates and decodes JWT
    - _Requirements: 2.1, 2.4_
  
  - [x] 2.3 Create authentication middleware


    - Implement auth middleware that extracts and verifies JWT from Authorization header
    - Add role-checking middleware for admin-only routes
    - _Requirements: 2.1, 2.4, 3.3_
  
  - [x] 2.4 Implement authentication controllers and routes


    - Create login controller with credential validation and token generation
    - Create register controller for creating new users (admin only)
    - Create getProfile controller to return current user data
    - Set up /api/auth routes with appropriate middleware
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 3. Implement employee management API endpoints


  - [x] 3.1 Create employee controllers


    - Implement getEmployees controller with pagination, search, and filter support
    - Implement getEmployeeById controller
    - Implement createEmployee controller with validation
    - Implement updateEmployee controller with validation
    - Implement deleteEmployee controller
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 6.1, 6.2_


  
  - [ ] 3.2 Set up employee routes with authorization
    - Create /api/employees routes
    - Apply auth middleware to all routes


    - Apply admin-only middleware to create, update, delete routes
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 3.3_



  
  - [ ] 3.3 Add request validation
    - Create validation schemas using express-validator for employee data
    - Add validation middleware to routes



    - _Requirements: 1.5, 4.2, 7.5_


- [ ] 4. Configure backend error handling and CORS
  - Create global error handler middleware
  - Configure CORS to allow frontend origin



  - Add error response formatting utility
  - Implement structured error responses for all error types
  - _Requirements: 4.2, 4.3, 7.1, 7.2, 7.3_

- [x] 5. Create Postman collection for API testing


  - Create Postman collection with authentication folder


  - Add all auth endpoints (login, register, profile) with example requests
  - Create employees folder with all CRUD endpoints
  - Set up environment variables for base URL and token
  - Add pre-request scripts for automatic token management


  - Add test scripts to validate response status and structure
  - _Requirements: 4.1, 4.4_

- [x] 6. Initialize Next.js frontend project


  - Create Next.js project with TypeScript, Tailwind CSS, and App Router
  - Install dependencies: @reduxjs/toolkit, react-redux, axios
  - Set up folder structure: app/(auth), app/(dashboard), components, lib, types


  - Configure Tailwind CSS with custom theme colors
  - Create .env.local with NEXT_PUBLIC_API_URL
  - _Requirements: 5.1, 5.2_




- [ ] 7. Set up Redux store and RTK Query
  - [ ] 7.1 Configure Redux store
    - Create store configuration with configureStore
    - Set up Redux Provider in root layout
    - Create TypeScript types for RootState and AppDispatch
    - _Requirements: 5.1, 5.2_


  


  - [ ] 7.2 Create auth slice
    - Define auth state interface (user, token, isAuthenticated, loading, error)
    - Create authSlice with reducers for login, logout, setUser
    - Add localStorage persistence for token
    - _Requirements: 2.3, 5.5_
  


  - [ ] 7.3 Create employees slice
    - Define employees state interface (list, currentEmployee, loading, error, pagination, filters)
    - Create employeesSlice with reducers for managing employee data


    - _Requirements: 5.2, 6.3_
  



  - [ ] 7.4 Set up RTK Query API slice
    - Create apiSlice with baseQuery configured for backend URL
    - Define endpoints: login, getProfile, getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee
    - Configure automatic token injection in headers
    - Set up cache invalidation tags



    - _Requirements: 5.2, 5.3_




- [x] 8. Create reusable UI components


  - Create Button component with variants (primary, secondary, danger)
  - Create Input component with label and error message support
  - Create Select component for dropdowns
  - Create Modal component for dialogs
  - Create Alert component for notifications
  - Create LoadingSpinner component


  - _Requirements: 5.3, 7.3, 7.5_

- [ ] 9. Build authentication pages and logic
  - [ ] 9.1 Create login page
    - Build login form with email and password fields


    - Add form validation
    - Connect to Redux auth actions and RTK Query login endpoint
    - Handle loading and error states
    - Redirect to dashboard on successful login
    - _Requirements: 2.1, 2.2, 5.3, 5.4, 7.3_


  
  - [ ] 9.2 Create authentication layout
    - Create auth layout without sidebar/header
    - Style authentication pages


    - _Requirements: 2.1_


  
  - [ ] 9.3 Implement protected route logic
    - Create middleware or HOC to check authentication status
    - Redirect unauthenticated users to login


    - Verify token on page load
    - _Requirements: 2.3, 2.4_

- [ ] 10. Build dashboard layout and navigation
  - Create dashboard layout with Sidebar and Header components
  - Implement Sidebar with navigation links (Dashboard, Employees, Profile)


  - Add role-based navigation (show Employees link only for admins)
  - Create Header with user info display and logout button
  - Implement logout functionality that clears Redux state and redirects to login
  - _Requirements: 2.3, 2.5, 3.3_




- [ ] 11. Create dashboard home page
  - Build dashboard home page with welcome message
  - Display user-specific information from Redux state
  - Create DashboardStats component showing relevant metrics


  - _Requirements: 3.1, 3.4_



- [ ] 12. Implement employee list page (admin only)
  - [x] 12.1 Create employee table component


    - Build EmployeeTable component with columns for name, email, department, role, status
    - Fetch employees using RTK Query
    - Display loading spinner while fetching
    - Handle and display error states


    - Add pagination controls


    - _Requirements: 1.2, 5.2, 5.3, 5.4_
  
  - [ ] 12.2 Add search functionality
    - Create SearchBar component with debounced input


    - Update Redux filters state on search input
    - Trigger API call with search parameter
    - Display filtered results count
    - _Requirements: 6.1, 6.3, 6.4_
  
  - [x] 12.3 Add filter functionality



    - Create FilterPanel component with department and role dropdowns
    - Update Redux filters state on filter selection
    - Trigger API call with filter parameters
    - Add clear filters button
    - _Requirements: 6.2, 6.3, 6.4, 6.5_
  
  - [ ] 12.4 Add action buttons to table
    - Add Edit and Delete buttons for each employee row
    - Implement delete confirmation modal
    - Connect delete action to RTK Query deleteEmployee endpoint
    - Show success/error notifications
    - _Requirements: 1.3, 1.4, 7.3_


- [ ] 13. Create employee form for create and edit
  - [ ] 13.1 Build EmployeeForm component
    - Create form with fields: firstName, lastName, email, phone, department, role, salary, hireDate, status, address
    - Add client-side validation for all fields
    - Support both create and edit modes
    - _Requirements: 1.1, 1.3, 1.5, 7.5_
  
  - [ ] 13.2 Create new employee page
    - Build page at /employees/new with EmployeeForm
    - Connect form submission to RTK Query createEmployee endpoint
    - Handle loading and error states
    - Show success notification and redirect to employee list on success
    - Restrict access to admin users only
    - _Requirements: 1.1, 1.5, 2.5, 5.3, 5.4, 7.3_
  
  - [ ] 13.3 Create edit employee page
    - Build page at /employees/[id] with EmployeeForm pre-filled with employee data
    - Fetch employee data by ID using RTK Query
    - Connect form submission to RTK Query updateEmployee endpoint
    - Handle loading and error states
    - Show success notification on update
    - Restrict access to admin users only
    - _Requirements: 1.3, 1.5, 2.5, 5.2, 5.3, 5.4, 7.3_

- [ ] 14. Create user profile page
  - Build profile page displaying current user's employee information
  - Fetch user profile data using RTK Query
  - Display employee details in a card layout
  - Ensure regular users can only view their own profile
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 15. Implement error handling and user feedback
  - [ ] 15.1 Add error boundaries
    - Create ErrorBoundary component to catch React errors
    - Display fallback UI when errors occur
    - _Requirements: 7.4_
  
  - [ ] 15.2 Implement toast notifications
    - Create toast notification system for success/error messages
    - Show notifications for CRUD operations
    - Display API error messages to users
    - _Requirements: 7.3, 7.5_
  
  - [ ] 15.3 Handle network errors
    - Display connection error message when API is unreachable
    - Add retry functionality
    - _Requirements: 5.4, 7.2_

- [ ] 16. Add authorization checks throughout the application
  - Implement role-based UI rendering (hide admin features from regular users)
  - Add authorization error handling for 403 responses
  - Display "unauthorized" message when users try to access restricted features
  - _Requirements: 2.5, 3.3, 3.5_

- [ ] 17. Polish UI and add responsive design
  - Ensure all pages are mobile-responsive
  - Add loading states to all async operations
  - Improve form styling and validation feedback
  - Add hover states and transitions
  - Ensure consistent spacing and typography
  - _Requirements: 5.3, 7.5_

- [ ] 18. Create seed data for development
  - Create script to populate in-memory storage with sample users and employees
  - Include admin and regular user accounts
  - Add diverse employee records for testing
  - _Requirements: 1.2, 2.1_
