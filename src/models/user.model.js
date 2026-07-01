const mongoose = require('mongoose') ;

const userSchema = new mongoose.Schema({

    username:{
        type:String,
        required: true ,
        unique: true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true,
    },

    role:{
        type: String,
        enum: ['buyer','seller','admin'],
        required: true 
    },

    isBlocked: {
        type: Boolean,
        default: false
    },

    isApproved: {
        type: Boolean,
        default: true
    },

    propic: {
        type: String,
        default: null
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },

    emailVerificationToken: {
        type: String,
        default: null
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

})

const userModel = mongoose.model('user', userSchema) ;

module.exports = userModel ;