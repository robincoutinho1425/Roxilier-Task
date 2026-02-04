const express = require('express');
const router = express.Router();
const { addStore, addUser, getDashboardStats, getUsers, getStores, getUserDetails } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('ADMIN'));

router.post('/stores', addStore);
router.post('/users', addUser);
router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.get('/stores', getStores);
router.get('/users/:id', getUserDetails);

module.exports = router;
