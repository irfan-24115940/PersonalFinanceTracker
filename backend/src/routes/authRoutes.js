/**
 * Auth Routes
 */

const express = require('express');
const router = express.Router();
const { login, verifyToken, changePin } = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/login', login);
router.get('/verify', authMiddleware, verifyToken);
router.post('/change-pin', authMiddleware, changePin);

module.exports = router;
