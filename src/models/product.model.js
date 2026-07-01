const mongoose = require('mongoose')

const productSchema = mongoose.Schema({

    name:{
        type : String,
        required: true
    },

    description:{
        type : String,
        required: true
    },

    price:{
        type : Number,
        required: true,
        min: 0
    },

    stock:{
        type : Number,
        required: true
    },

    images:{
        type : String,
        required: true
    },

    category:{
        type : String,
        required: true
    },

    seller:{
        type : mongoose.Schema.Types.ObjectId,
        required: true
    },

    reviews: [
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        },
        rating: Number,
        comment: String
    }
    ],

    ratings: {
        type: Number,
        default: 0
    },

    numOfReviews: {
        type: Number,
        default: 0
    },

})

const productModel = mongoose.model('product', productSchema) ;

module.exports = productModel ;