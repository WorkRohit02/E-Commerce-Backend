const cartModel = require('../models/cart.model') 
const productModel = require('../models/product.model')


async function addToCart(req, res) {
    try {

        const userId = req.user.id;
        const productId = req.params.productId;

        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        let cart = await cartModel.findOne({ user: userId });

        if (!cart) {
            cart = new cartModel({
                user: userId,
                items: [{
                    product: productId,
                    quantity: 1
                }]
            });
        }
        else {

            const item = cart.items.find(
                item => item.product.toString() === productId
            );

            if (item) {
                item.quantity += 1;
            }
            else {
                cart.items.push({
                    product: productId,
                    quantity: 1
                });
            }
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart",
            cart
        });

    } 
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}


async function getCart(req,res){

    try{

        const userId = req.user.id;

        const cart = await cartModel.findOne({user:userId}).populate('items.product');

        return res.status(200).json({
            message:"Cart fetched successfully",
            cart
        })

    }
    catch(err){
        console.log(err)
        return res.json({
            message:err.message
        })
    }
    

}


async function deleteFromCart(req,res){

    try {

        const userId = req.user.id;
        const productId = req.params.productId;

        const cart = await cartModel.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Product removed from cart",
            cart
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}


async function deleteCart(req,res){

    try {
        const { id } = req.params;
        const userId = req.user.id;

        const cart = await cartModel.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const product = await cartModel.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        res.status(200).json({
            message: "Cart deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }


}



module.exports = {addToCart, getCart, deleteFromCart, deleteCart}