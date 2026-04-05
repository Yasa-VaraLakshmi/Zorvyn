const router = require('express').Router();
const { summary } = require('../controllers/dashboardController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/rbac');

router.get('/summary', auth, authorize('viewer', 'analyst', 'admin'), summary);

module.exports = router;
