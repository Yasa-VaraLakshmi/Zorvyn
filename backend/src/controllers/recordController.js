const { validationResult } = require('express-validator');
const recordService = require('../services/recordService');

const createRecord = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() });
    const record = await recordService.createRecord(req.body, req.user.id);
    res.status(201).json({ success: true, record });
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() });
    const record = await recordService.updateRecord(req.params.id, req.body);
    res.json({ success: true, record });
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);
    res.json({ success: true, message: 'Record deleted' });
  } catch (error) {
    next(error);
  }
};

const listRecords = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ success: false, errors: errors.array() });
    const result = await recordService.listRecords(req.query);
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

module.exports = { createRecord, updateRecord, deleteRecord, listRecords };
