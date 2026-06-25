const mongoose = require('mongoose'); 


const cartSchema = mongoose.Schema({

    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "product",
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                min: 1,
                default: 1
            }
        }
    ]

})

const cartModel = mongoose.model('cart', cartSchema)
module.exports = cartModel;