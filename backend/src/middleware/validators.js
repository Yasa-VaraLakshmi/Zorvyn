const { body, param, query } = require('express-validator');

const registerValidator = [
  body('name').notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
  body('role').optional().isIn(['viewer', 'analyst', 'admin'])
];

const loginValidator = [
  body('email').isEmail(),
  body('password').notEmpty()
];

const userRoleValidator = [
  param('id').isInt(),
  body('role').isIn(['viewer', 'analyst', 'admin'])
];

const userStatusValidator = [
  param('id').isInt(),
  body('status').isIn(['active', 'inactive'])
];

const recordCreateValidator = [
  body('amount').isFloat(),
  body('type').isIn(['income', 'expense']),
  body('category').notEmpty(),
  body('date').isISO8601(),
  body('notes').optional().isString()
];

const recordUpdateValidator = [
  param('id').isInt(),
  body('amount').optional().isFloat(),
  body('type').optional().isIn(['income', 'expense']),
  body('category').optional().notEmpty(),
  body('date').optional().isISO8601(),
  body('notes').optional().isString()
];

const recordQueryValidator = [
  query('page').optional({ checkFalsy: true }).isInt({ min: 1 }).toInt(),
  query('limit').optional({ checkFalsy: true }).isInt({ min: 1 }).toInt(),
  query('type').optional({ checkFalsy: true }).isIn(['income', 'expense']),
  query('category').optional({ checkFalsy: true }).isString(),
  query('startDate').optional({ checkFalsy: true }).isISO8601(),
  query('endDate').optional({ checkFalsy: true }).isISO8601(),
  query('search').optional({ checkFalsy: true }).isString(),
  query('sort').optional({ checkFalsy: true }).isIn(['latest', 'oldest', 'amount_high', 'amount_low'])
];

module.exports = {
  registerValidator,
  loginValidator,
  userRoleValidator,
  userStatusValidator,
  recordCreateValidator,
  recordUpdateValidator,
  recordQueryValidator
};
