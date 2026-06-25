const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },

            quantity: {
                type: Number,
                required: true
            },

            price: {
                type: Number,
                required: true
            }
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed', 'refunded'],
        default: 'pending'
    },

    orderStatus: {
        type: String,
        enum: [
            'placed',
            'confirmed',
            'packed',
            'shipped',
            'out_for_delivery',
            'delivered',
            'cancelled'
        ],
        default: 'placed'
    },

    shippingAddress: {
        fullName: String,
        phone: String,
        addressLine1: String,
        addressLine2: String,
        city: String,
        state: String,
        pincode: String,
        country: String
    },

    paymentId: String,       // Razorpay Payment ID
    orderId: String,         // Razorpay Order ID

}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);