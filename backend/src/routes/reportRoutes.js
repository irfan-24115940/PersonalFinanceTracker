const express = require('express');
const router = express.Router();
const { getReportData } = require('../controllers/reportController');
const auth = require('../middlewares/authMiddleware');

router.use(auth);
router.get('/', getReportData);

module.exports = router;
