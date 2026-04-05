const { validationResult } = require('express-validator');
const userService = require('../services/userService');

const getUsers = async (req, res, next) => {
  try {
    const users = await userService.listUsers();
    res.json({ success: true, users });
  } catch (error) {
    next(error);
  }
};

const changeRole = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() });
    const user = await userService.updateRole(req.params.id, req.body.role);
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

const changeStatus = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() });
    const user = await userService.updateStatus(req.params.id, req.body.status);
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, changeRole, changeStatus };
