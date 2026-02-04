const express = require('express');
const router = express.Router();
const { getStoreOwnerDashboard } = require('../controllers/storeOwnerController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('STORE_OWNER'));

router.get('/dashboard', getStoreOwnerDashboard);

module.exports = router;
