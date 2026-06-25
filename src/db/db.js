const mongoose = require('mongoose') ;
const dotenv = require('dotenv') ;

dotenv.config() ;

async function connectDB(){

    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DataBase Connected")
    }
    catch(err){
        console.log(err) ;
    }
    
}


module.exports = connectDB ;