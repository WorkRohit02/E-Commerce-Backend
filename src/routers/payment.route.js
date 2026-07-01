const express = require('express');
const router = express();
const paymentController = require('../controllers/payment.controller');
const { authBuyer } = require('../middlewares/auth.middleware');


// Create Razorpay order
router.post('/create-order', authBuyer, paymentController.createRazorpayOrder);

// Verify payment
router.post('/verify', authBuyer, paymentController.verifyPayment);

// Handle payment failure
router.post('/failure', authBuyer, paymentController.handlePaymentFailure);

// Get payment details
router.get('/details/:paymentId', authBuyer, paymentController.getPaymentDetails);


module.exports = router;
