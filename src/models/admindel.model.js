const mongoose = require('mongoose') ;

const admindelSchema = new mongoose.Schema({

    pdId:{
        type:String,
        required: true ,
        unique: true
    },

    reason:{
        type:String,
    },


})

const delModel = mongoose.model('admindel', admindelSchema) ;

module.exports = delModel ;