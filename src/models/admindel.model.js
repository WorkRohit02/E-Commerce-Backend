const mongoose = require('mongoose') ;

const admindel = new mongoose.Schema({

    pdId:{
        type:String,
        required: true ,
        unique: true
    },

    reason:{
        type:String,
    },


})

const delModel = mongoose.model('user', admindelSchema) ;

module.exports = delModel ;