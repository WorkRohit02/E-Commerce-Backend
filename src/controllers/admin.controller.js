const userModel = require('../models/user.model');
const productModel = require('../models/product.model');
const orderModel = require('../models/order.model');
const delModel = require('../models/admindel.model')



async function getAllUsers(req, res) {
    try {
        const users = await userModel.find({}, '-password').sort({ createdAt: -1 });

        res.status(200).json({
            message: "All users fetched successfully",
            users,
            totalUsers: users.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function blockUser(req, res) {
    try {
        const { userId } = req.params;
        const { isBlocked } = req.body;

        const user = await userModel.findByIdAndUpdate(
            userId,
            { isBlocked },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: `User ${isBlocked ? 'blocked' : 'unblocked'} successfully`,
            user
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function approveSeller(req, res) {
    try {
        const { sellerId } = req.params;
        const { isApproved } = req.body;

        const seller = await userModel.findByIdAndUpdate(
            sellerId,
            { isApproved },
            { new: true }
        ).select('-password');

        if (!seller) {
            return res.status(404).json({
                message: "Seller not found"
            });
        }

        res.status(200).json({
            message: `Seller ${isApproved ? 'approved' : 'rejected'} successfully`,
            seller
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function getAllSellers(req, res) {
    try {
        const sellers = await userModel.find({ role: 'seller' }, '-password').sort({ createdAt: -1 });

        res.status(200).json({
            message: "All sellers fetched successfully",
            sellers,
            totalSellers: sellers.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function deleteProduct(req, res) {
    try {
        const { productId } = req.params;
        const { reason } = req.body;


        const pddele = new delModel({
            pdId: productId,
            reason: reason || "No reason provided"
        })


        const product = await productModel.findByIdAndDelete(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            deletedProduct: product,
            reason: reason || "No reason provided"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function getAllProducts(req, res) {
    try {
        const products = await productModel.find()
            .populate('seller', 'username email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All products fetched successfully",
            products,
            totalProducts: products.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function getCategories(req, res) {
    try {
        const categories = await productModel.distinct('category');

        res.status(200).json({
            message: "All categories fetched successfully",
            categories,
            totalCategories: categories.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function getProductsByCategory(req, res) {
    try {
        const { category } = req.params;

        const products = await productModel.find({ category })
            .populate('seller', 'username email');

        res.status(200).json({
            message: `Products in ${category} category fetched successfully`,
            category,
            products,
            totalProducts: products.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function getAllOrders(req, res) {
    try {
        const orders = await orderModel.find()
            .populate('user', 'username email')
            .populate('products.product')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All orders fetched successfully",
            orders,
            totalOrders: orders.length
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}



async function getAnalytics(req, res) {
    try {
        // Total users
        const totalUsers = await userModel.countDocuments();
        const totalBuyers = await userModel.countDocuments({ role: 'buyer' });
        const totalSellers = await userModel.countDocuments({ role: 'seller' });
        const blockedUsers = await userModel.countDocuments({ isBlocked: true });

        // Total products
        const totalProducts = await productModel.countDocuments();

        // Total orders
        const totalOrders = await orderModel.countDocuments();
        const totalRevenue = await orderModel.aggregate([
            { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ]);

        // Orders by status
        const ordersByStatus = await orderModel.aggregate([
            { $group: { _id: '$orderStatus', count: { $sum: 1 } } }
        ]);

        // Payment status
        const paymentStatus = await orderModel.aggregate([
            { $group: { _id: '$paymentStatus', count: { $sum: 1 } } }
        ]);

        // Categories
        const categories = await productModel.distinct('category');

        // Recent orders
        const recentOrders = await orderModel.find()
            .populate('user', 'username email')
            .sort({ createdAt: -1 })
            .limit(5);

        const analytics = {
            users: {
                total: totalUsers,
                buyers: totalBuyers,
                sellers: totalSellers,
                blocked: blockedUsers
            },
            products: {
                total: totalProducts,
                categories: categories.length
            },
            orders: {
                total: totalOrders,
                revenue: totalRevenue[0]?.total || 0,
                byStatus: ordersByStatus,
                byPaymentStatus: paymentStatus
            },
            recentOrders
        };

        res.status(200).json({
            message: "Analytics fetched successfully",
            analytics
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}


module.exports = {
    getAllUsers,
    blockUser,
    approveSeller,
    getAllSellers,
    deleteProduct,
    getAllProducts,
    getCategories,
    getProductsByCategory,
    getAllOrders,
    getAnalytics
};
