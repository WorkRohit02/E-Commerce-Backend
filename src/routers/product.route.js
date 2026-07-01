const express = require('express')
const router = express() 
const productController = require('../controllers/product.controller')
const { authSeller , authBuyer} = require('../middlewares/auth.middleware')
const upload = require('../middlewares/upload.middleware')


//              SELLER


router.post('/products/create' , authSeller , upload.single('image') , productController.createProduct)

router.get('/products/list' , authSeller ,  productController.getOwnProducts)

router.put('/products/:id' , authSeller , upload.single('image') , productController.editProduct)

router.delete('/products/delete/:id' , authSeller , productController.deleteProduct)

router.get('/products/searchS' , authSeller , productController.searchProductsS)



//              BUYER


router.get('/products' , authBuyer , productController.getAllProducts)

router.get('/products/open/:id' , authBuyer , productController.getSingleProduct)

router.get('/products/searchB' , authBuyer , productController.searchProductsB)


module.exports = router ;