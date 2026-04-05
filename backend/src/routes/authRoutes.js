const router = require('express').Router();
const { register, login, me } = require('../controllers/authController');
const { registerValidator, loginValidator } = require('../middleware/validators');
const auth = require('../middleware/auth');

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);
router.get('/me', auth, me);

module.exports = router;
