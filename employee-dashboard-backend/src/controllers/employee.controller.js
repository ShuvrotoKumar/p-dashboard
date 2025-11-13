const Employee = require('../models/Employee');
const { employees } = require('../config/db');

const getEmployees = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', department = '', role = '' } = req.query;

    let filteredEmployees = [...employees];

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredEmployees = filteredEmployees.filter(emp =>
        emp.firstName.toLowerCase().includes(searchLower) ||
        emp.lastName.toLowerCase().includes(searchLower) ||
        emp.email.toLowerCase().includes(searchLower) ||
        emp.id.toLowerCase().includes(searchLower)
      );
    }

    // Department filter
    if (department) {
      filteredEmployees = filteredEmployees.filter(emp =>
        emp.department.toLowerCase() === department.toLowerCase()
      );
    }

    // Role filter
    if (role) {
      filteredEmployees = filteredEmployees.filter(emp =>
        emp.role.toLowerCase() === role.toLowerCase()
      );
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: {
        employees: paginatedEmployees,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: filteredEmployees.length,
          totalPages: Math.ceil(filteredEmployees.length / limit)
        }
      }
    });
  } catch (error) {

    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Failed to get employees',
        code: 'GET_EMPLOYEES_ERROR'
      }
    });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Employee not found',
          code: 'EMPLOYEE_NOT_FOUND'
        }
      });
    }

    res.json({
      success: true,
      data: { employee }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Failed to get employee',
        code: 'GET_EMPLOYEE_ERROR'
      }
    });
  }
};

const createEmployee = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      department,
      role,
      salary,
      hireDate,
      status,
      address
    } = req.body;


    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'First name, last name, and email are required',
          code: 'MISSING_REQUIRED_FIELDS'
        }
      });
    }

    const existingEmployee = employees.find(emp => emp.email === email);
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Employee with this email already exists',
          code: 'EMPLOYEE_EXISTS'
        }
      });
    }

    const newEmployee = new Employee({
      firstName,
      lastName,
      email,
      phone,
      department,
      role,
      salary,
      hireDate,
      status,
      address
    });

    employees.push(newEmployee);

    res.status(201).json({
      success: true,
      data: { employee: newEmployee }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Failed to create employee',
        code: 'CREATE_EMPLOYEE_ERROR'
      }
    });
  }
};


const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const employeeIndex = employees.findIndex(emp => emp.id === id);

    if (employeeIndex === -1) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Employee not found',
          code: 'EMPLOYEE_NOT_FOUND'
        }
      });
    }

    if (updateData.email && updateData.email !== employees[employeeIndex].email) {
      const emailExists = employees.find(emp => emp.email === updateData.email);
      if (emailExists) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Email already in use',
            code: 'EMAIL_EXISTS'
          }
        });
      }
    }

    const employeeInstance = Object.assign(new Employee({}), employees[employeeIndex]);
    employeeInstance.update(updateData);

    employees[employeeIndex] = employeeInstance;

    res.json({
      success: true,
      data: { employee: employeeInstance }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Failed to update employee',
        code: 'UPDATE_EMPLOYEE_ERROR'
      }
    });
  }
};


const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employeeIndex = employees.findIndex(emp => emp.id === id);

    if (employeeIndex === -1) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Employee not found',
          code: 'EMPLOYEE_NOT_FOUND'
        }
      });
    }

    employees.splice(employeeIndex, 1);

    res.json({
      success: true,
      data: { message: 'Employee deleted successfully' }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Failed to delete employee',
        code: 'DELETE_EMPLOYEE_ERROR'
      }
    });
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
