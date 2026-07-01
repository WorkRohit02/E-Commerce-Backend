const express = require('express') ;
const authController = require('../controllers/auth.controller')
const router = express() ;




router.post('/register' , authController.register)

router.post('/login', authController.login)

router.post('/logout', authController.logout)

router.get('/profile', authController.profile)
router.get('/verify-email', authController.verifyEmail)


module.exports = router ;