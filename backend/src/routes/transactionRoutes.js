const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/transactionController');
const auth = require('../middlewares/authMiddleware');

router.use(auth);
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);
router.get('/summary', ctrl.getSummary);
router.get('/weekly', ctrl.getWeeklyData);
router.get('/monthly', ctrl.getMonthlyData);

module.exports = router;
