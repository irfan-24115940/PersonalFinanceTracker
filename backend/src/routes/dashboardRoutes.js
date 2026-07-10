const express = require('express');
const router = express.Router();
const { getDashboard } = require('../controllers/dashboardController');
const auth = require('../middlewares/authMiddleware');

router.use(auth);
router.get('/', getDashboard);

module.exports = router;
