const productModel = require('../models/product.model')
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const {uploadFile} = require('../services/storage.service')



async function createProduct(req,res){

    const token = req.cookies.token ;

    try{

        const decoded = jwt.verify(token , process.env.JWT_SECRET) ;
        const seller = await userModel.findById(decoded.id) ;

        const {name, description, price, stock, images, category} = req.body 
        const file = req.file ;

        const pdphoto = await uploadFile(file.buffer.toString('base64')) ;

        const product = new productModel({

            name,
            description,
            price,
            stock,
            images: pdphoto.url,
            category,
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


async function editProduct(req, res) {
    try {
        const { id } = req.params;
        const { name, description, price, stock, category } = req.body;
        const file = req.file;

        // Check if product exists
        const product = await productModel.findById(id);
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.seller.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only edit your own products"
            });
        }

        if (name) product.name = name;
        if (description) product.description = description;
        if (price) product.price = price;
        if (stock !== undefined) product.stock = stock;
        if (category) product.category = category;

        if (file) {
            const pdphoto = await uploadFile(file.buffer.toString('base64'));
            product.images = pdphoto.url;
        }

        await product.save();

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (err) {
        console.error(err);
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

    const products = await productModel.aggregate([
        { $sample: { size: await productModel.countDocuments() } }
    ]);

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







module.exports = {createProduct, getOwnProducts, deleteProduct, getAllProducts , getSingleProduct , searchProductsB , searchProductsS, editProduct}