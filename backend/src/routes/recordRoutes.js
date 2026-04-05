const router = require('express').Router();
const {
  createRecord,
  updateRecord,
  deleteRecord,
  listRecords
} = require('../controllers/recordController');
const {
  recordCreateValidator,
  recordUpdateValidator,
  recordQueryValidator
} = require('../middleware/validators');
const auth = require('../middleware/auth');
const authorize = require('../middleware/rbac');

router.use(auth);

router.get('/', authorize('admin', 'analyst'), recordQueryValidator, listRecords);
router.post('/', authorize('admin'), recordCreateValidator, createRecord);
router.put('/:id', authorize('admin'), recordUpdateValidator, updateRecord);
router.delete('/:id', authorize('admin'), deleteRecord);

module.exports = router;
