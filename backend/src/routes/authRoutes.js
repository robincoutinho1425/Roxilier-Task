const express = require('express');
const router = express.Router();
const { register, login, updatePassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.put('/update-password', protect, updatePassword);

module.exports = router;
