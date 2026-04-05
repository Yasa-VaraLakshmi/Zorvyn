const router = require('express').Router();
const { getUsers, changeRole, changeStatus } = require('../controllers/userController');
const { userRoleValidator, userStatusValidator } = require('../middleware/validators');
const auth = require('../middleware/auth');
const authorize = require('../middleware/rbac');

router.use(auth, authorize('admin'));

router.get('/', getUsers);
router.patch('/:id/role', userRoleValidator, changeRole);
router.patch('/:id/status', userStatusValidator, changeStatus);

module.exports = router;
