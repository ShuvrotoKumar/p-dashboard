const express = require('express');
const router = express.Router();
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employee.controller');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { employeeValidationRules, validate } = require('../utils/validators');

// All routes require authentication
router.use(authenticate);

// Get all employees (authenticated users)
router.get('/', getEmployees);

// Get employee by ID (authenticated users)
router.get('/:id', getEmployeeById);

// Create employee (admin only)
router.post('/', requireAdmin, employeeValidationRules(), validate, createEmployee);

// Update employee (admin only)
router.put('/:id', requireAdmin, employeeValidationRules(), validate, updateEmployee);

// Delete employee (admin only)
router.delete('/:id', requireAdmin, deleteEmployee);

module.exports = router;
