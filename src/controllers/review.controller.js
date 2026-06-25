const { get } = require('mongoose');
// const reviewModel = require('../models/review.model')
const userModel = require('../models/user.model')
const productModel = require('../models/product.model')


async function addReview(req, res) {
    try {

        const { rating, comment } = req.body;
        const productId = req.params.productId;


        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const alreadyReviewed = product.reviews.find(
            review => review.user.toString() === req.user.id
        );

        if (alreadyReviewed) {
            return res.status(400).json({
                message: "You have already reviewed this product"
            });
        }

        product.reviews.push({
            user: req.user.id,
            rating,
            comment
        });

        product.numOfReviews = product.reviews.length;

        let totalRating = 0;

        product.reviews.forEach(review => {
            totalRating += review.rating;
        });

        product.ratings = totalRating / product.numOfReviews;

        await product.save();

        res.status(201).json({
            message: "Review added successfully",
            product
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}


async function getProductReviews(req, res) {
    try {

        const product = await productModel
            .findById(req.params.productId)
            .populate("reviews.user", "name");

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            reviews: product.reviews
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}






module.exports = {addReview, getProductReviews}