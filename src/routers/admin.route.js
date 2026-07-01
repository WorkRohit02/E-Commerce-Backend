const express = require('express');
const router = express();
const adminController = require('../controllers/admin.controller');
const { authAdmin } = require('../middlewares/admin.middleware');



router.get('/users', authAdmin, adminController.getAllUsers);

router.put('/users/:userId/block', authAdmin, adminController.blockUser);

router.get('/sellers', authAdmin, adminController.getAllSellers);

router.put('/sellers/:sellerId/approve', authAdmin, adminController.approveSeller);


//          Product


router.get('/products', authAdmin, adminController.getAllProducts);

router.delete('/products/:productId', authAdmin, adminController.deleteProduct);


//          Category
router.get('/categories', authAdmin, adminController.getCategories);

router.get('/categories/:category/products', authAdmin, adminController.getProductsByCategory);


//             Order

router.get('/orders', authAdmin, adminController.getAllOrders);


router.get('/analytics', authAdmin, adminController.getAnalytics);


module.exports = router;
