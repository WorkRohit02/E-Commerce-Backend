const productModel = require('../models/product.model')
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')


async function createProduct(req,res){

    const token = req.cookies.token ;

    try{

        const decoded = jwt.verify(token , process.env.JWT_SECRET) ;
        const seller = await userModel.findById(decoded.id) ;

        // category -> to add later
        const {name, description, price, stock} = req.body 

        const product = new productModel({

            name,
            description,
            price,
            stock,
            // images,
            // category,
            seller: decoded.id

        })

        await product.save() ;

        res.status(200).json({
            message:"Product Created Successfully",
            product
        })

    }
    catch(err){
        console.error(err) ;
        return res.status(500).json({message:err.message}) ;
    }

}


async function getOwnProducts(req,res){

    const userId = req.user.id;

    const products = await productModel.find({
        seller: userId
    });

    res.status(200).json({
        message: "Products fetched successfully",
        products
    });

}


async function deleteProduct(req,res){

    try {
        const { id } = req.params;

        const product = await productModel.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }

}


async function searchProductsS(req, res) {
    try {

        const keyword = req.query.keyword;

        const products = await productModel.find({
            seller: req.user.id,
            name: {
                $regex: keyword,

                // i means case-insensitive.
                $options: "i"
            }
        });

        res.status(200).json({
            message: "Products found",
            products
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}






//                      BUYER


async function getAllProducts(req,res){

    const products = await productModel.find();

    res.status(200).json({
        message: "Products fetched successfully",
        products
    });

}


async function getSingleProduct(req,res){

    const productId = req.params.id ;

    const product = await productModel.findById(productId) ;

    res.status(200).json({
        message: "Product fetched successfully",
        product
    });



}


async function searchProductsB(req, res) {
    try {

        const keyword = req.query.keyword;

        const products = await productModel.find({
            name: {
                $regex: keyword,

                // i means case-insensitive.
                $options: "i"
            }
        });

        res.status(200).json({
            message: "Products found",
            products
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}







module.exports = {createProduct, getOwnProducts, deleteProduct, getAllProducts , getSingleProduct , searchProductsB , searchProductsS}