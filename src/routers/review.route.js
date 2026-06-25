const express = require('express') ;
const router = express() ;
const reviewController = require('../controllers/review.controller')
const { authBuyer } = require('../middlewares/auth.middleware');





router.post('/give/:productId' , authBuyer , reviewController.addReview)

router.get('/:productId' , authBuyer , reviewController.getProductReviews)





module.exports = router ;