const User = require('../models/User');
const { users, employees } = require('../config/db');
const { generateToken } = require('../utils/jwt');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Email and password are required',
          code: 'MISSING_CREDENTIALS'
        }
      });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS'
        }
      });
    }

    const userInstance = Object.assign(new User({}), user);
    const isPasswordValid = await userInstance.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS'
        }
      });
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role
    });


    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          employeeId: user.employeeId
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Login failed',
        code: 'LOGIN_ERROR'
      }
    });
  }
};

const register = async (req, res) => {
  try {
    const { email, password, role, employeeId } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Email and password are required',
          code: 'MISSING_FIELDS'
        }
      });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'User already exists',
          code: 'USER_EXISTS'
        }
      });
    }


    const newUser = new User({ email, password, role, employeeId });
    await newUser.hashPassword();

    users.push(newUser);

    res.status(201).json({
      success: true,
      data: {
        user: newUser.toJSON()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Registration failed',
        code: 'REGISTER_ERROR'
      }
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'User not found',
          code: 'USER_NOT_FOUND'
        }
      });
    }

    const employee = employees.find(e => e.id === user.employeeId);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          employeeId: user.employeeId
        },
        employee: employee || null
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        message: error.message || 'Failed to get profile',
        code: 'PROFILE_ERROR'
      }
    });
  }
};

module.exports = {
  login,
  register,
  getProfile
};
