const { verifyToken } = require('../utils/jwt');
const { users } = require('../config/db');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'No token provided',
          code: 'NO_TOKEN'
        }
      });
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    const user = users.find(u => u.id === decoded.userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'User not found',
          code: 'USER_NOT_FOUND'
        }
      });
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role,
      employeeId: user.employeeId
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: {
        message: error.message || 'Authentication failed',
        code: 'AUTH_FAILED'
      }
    });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: {
        message: 'Admin access required',
        code: 'FORBIDDEN'
      }
    });
  }
  next();
};

module.exports = {
  authenticate,
  requireAdmin
};
