const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { authBuyer, authSeller } = require('../middlewares/auth.middleware');


// Buyer Routes
router.post('/orders', authBuyer, orderController.createOrder);
router.get('/orders/my-orders', authBuyer, orderController.getMyOrders);
router.get('/orders/:orderId', authBuyer, orderController.getOrderById);
router.delete('/orders/:orderId/cancel', authBuyer, orderController.cancelOrder);


// Seller Routes
router.get('/orders', authSeller, orderController.getAllOrders);
router.patch('/orders/:orderId/status', authSeller, orderController.updateOrderStatus);


module.exports = router;