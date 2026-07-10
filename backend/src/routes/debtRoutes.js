const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/debtController');
const auth = require('../middlewares/authMiddleware');

router.use(auth);
router.get('/', ctrl.getAll);
router.get('/summary', ctrl.getSummary);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
