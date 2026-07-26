const express = require('express');
const router = express.Router();
const {
  register, login, getMe, updateProfile, changePassword,
  forgotPassword, resetPassword, addAddress, deleteAddress,
  toggleWishlist, getWishlist,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

router.get('/me', protect, getMe);
router.put('/me', protect, updateProfile);
router.put('/change-password', protect, changePassword);

router.post('/address', protect, addAddress);
router.delete('/address/:id', protect, deleteAddress);

router.get('/wishlist', protect, getWishlist);
router.post('/wishlist/:productId', protect, toggleWishlist);

module.exports = router;
