const Razorpay = require('razorpay');
const crypto = require('crypto');
const orderModel = require('../models/order.model');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummykey123',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummysecret123'
});


// Create Razorpay Order
async function createRazorpayOrder(req, res) {
    try {
        const { amount, orderId } = req.body;

        // Validate order exists
        const order = await orderModel.findById(orderId);
        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Amount should be in paise (multiply by 100)
        const options = {
            amount: Math.round(amount * 100),
            currency: 'INR',
            receipt: orderId,
            payment_capture: 1
        };

        const razorpayOrder = await razorpay.orders.create(options);

        res.status(200).json({
            message: "Razorpay order created successfully",
            razorpayOrder
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
}


// Verify Payment
async function verifyPayment(req, res) {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

        // Verify signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({
                message: "Payment verification failed - Invalid signature"
            });
        }

        // Update order payment status
        const order = await orderModel.findByIdAndUpdate(
            orderId,
            {
                paymentStatus: 'paid',
                orderStatus: 'confirmed',
                razorpayPaymentId: razorpay_payment_id,
                razorpayOrderId: razorpay_order_id
            },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Payment verified successfully",
            order
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
}


// Handle Payment Failure
async function handlePaymentFailure(req, res) {
    try {
        const { orderId, reason } = req.body;

        const order = await orderModel.findByIdAndUpdate(
            orderId,
            {
                paymentStatus: 'failed'
            },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Payment marked as failed",
            order,
            reason
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
}


// Get Payment Details
async function getPaymentDetails(req, res) {
    try {
        const { paymentId } = req.params;

        const paymentDetails = await razorpay.payments.fetch(paymentId);

        res.status(200).json({
            message: "Payment details fetched successfully",
            paymentDetails
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: err.message
        });
    }
}


module.exports = {
    createRazorpayOrder,
    verifyPayment,
    handlePaymentFailure,
    getPaymentDetails
};
