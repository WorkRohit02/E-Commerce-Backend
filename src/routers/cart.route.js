const express = require('express');
const { authBuyer } = require('../middlewares/auth.middleware');
const router = express() ;
const cartController = require('../controllers/cart.controller')


router.post('/add/:productId' , authBuyer, cartController.addToCart);

router.get('/see' , authBuyer, cartController.getCart)


//  below not working 

router.delete('/delete/:id' , authBuyer , cartController.deleteFromCart)

router.delete('/delete/all' , authBuyer , cartController.deleteCart)






module.exports = router