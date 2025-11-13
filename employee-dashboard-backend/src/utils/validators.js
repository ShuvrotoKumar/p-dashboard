const { body, validationResult } = require('express-validator');

const employeeValidationRules = () => {
  return [
    body('firstName')
      .trim()
      .notEmpty()
      .withMessage('First name is required')
      .isLength({ min: 2, max: 50 })
      .withMessage('First name must be between 2 and 50 characters'),
    
    body('lastName')
      .trim()
      .notEmpty()
      .withMessage('Last name is required')
      .isLength({ min: 2, max: 50 })
      .withMessage('Last name must be between 2 and 50 characters'),
    
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Must be a valid email address'),
    
    body('phone')
      .optional()
      .trim()
      .matches(/^[\d\s\-\+\(\)]+$/)
      .withMessage('Phone number must contain only digits and valid characters'),
    
    body('department')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Department must not exceed 100 characters'),
    
    body('role')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Role must not exceed 100 characters'),
    
    body('salary')
      .optional()
      .isNumeric()
      .withMessage('Salary must be a number')
      .isFloat({ min: 0 })
      .withMessage('Salary must be a positive number'),
    
    body('status')
      .optional()
      .isIn(['active', 'inactive'])
      .withMessage('Status must be either active or inactive')
  ];
};


const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: errors.array()
      }
    });
  }
  next();
};

module.exports = {
  employeeValidationRules,
  validate
};
