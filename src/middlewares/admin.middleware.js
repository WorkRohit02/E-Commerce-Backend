const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

async function authAdmin(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "Not logged in" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        if (user.isBlocked) {
            return res.status(403).json({ message: "Your account has been blocked" });
        }

        req.user = {
            id: user._id,
            role: user.role,
            username: user.username
        };

        next();

    } catch (error) {
        res.status(401).json({ message: "Not logged in" });
    }
}

module.exports = { authAdmin };
