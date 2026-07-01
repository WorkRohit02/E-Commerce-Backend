const orderModel = require('../models/order.model')
const userModel = require('../models/user.model')
const productModel = require('../models/product.model')
const { sendOrderConfirmationEmail } = require('../services/email.service')


async function createOrder(req, res) {
    try {
        const { products, shippingAddress } = req.body;
        const decoded = req.user;

        // Validate products exist and calculate total amount
        let calculatedTotal = 0;
        for (let item of products) {
            const product = await productModel.findById(item.product);
            if (!product) {
                return res.status(404).json({
                    message: `Product ${item.product} not found`
                });
            }
            calculatedTotal += item.price * item.quantity;
        }

        const order = new orderModel({
            user: decoded.id,
            products,
            totalAmount: calculatedTotal,
            shippingAddress,
            orderStatus: 'placed',
            paymentStatus: 'pending'
        });

        await order.save();

        const user = await userModel.findById(decoded.id);
        if (user && user.email) {
            await sendOrderConfirmationEmail(user, order);
        }

        res.status(201).json({
            message: "Order Created Successfully",
            order
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
}


async function getMyOrders(req, res) {
    try {
        const decoded = req.user;

        const orders = await orderModel.find({ user: decoded.id })
            .populate('products.product')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Orders fetched successfully",
            orders
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
}


async function getAllOrders(req, res) {
    try {
        const orders = await orderModel.find()
            .populate('user')
            .populate('products.product')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All orders fetched successfully",
            orders
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
}


async function updateOrderStatus(req, res) {
    try {
        const { orderId } = req.params;
        const { orderStatus, paymentStatus } = req.body;

        const order = await orderModel.findById(orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (orderStatus) {
            order.orderStatus = orderStatus;
        }
        if (paymentStatus) {
            order.paymentStatus = paymentStatus;
        }

        await order.save();

        res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
}


async function getOrderById(req, res) {
    try {
        const { orderId } = req.params;

        const order = await orderModel.findById(orderId)
            .populate('user')
            .populate('products.product');

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order fetched successfully",
            order
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
}


async function cancelOrder(req, res) {
    try {
        const { orderId } = req.params;

        const order = await orderModel.findById(orderId);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.orderStatus === 'cancelled') {
            return res.status(400).json({
                message: "Order is already cancelled"
            });
        }

        if (order.orderStatus !== 'placed') {
            return res.status(400).json({
                message: "Can only cancel orders in placed status"
            });
        }

        order.orderStatus = 'cancelled';
        await order.save();

        res.status(200).json({
            message: "Order cancelled successfully",
            order
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: err.message });
    }
}


module.exports = {createOrder, getMyOrders, getAllOrders, updateOrderStatus, getOrderById, cancelOrder}