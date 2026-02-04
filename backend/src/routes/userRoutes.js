const express = require('express');
const router = express.Router();
const { getAllStores, rateStore } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('USER'));

router.get('/stores', getAllStores);
router.post('/rate', rateStore);

module.exports = router;
