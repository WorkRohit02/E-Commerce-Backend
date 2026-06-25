const express = require('express') ;
const jwt = require('jsonwebtoken') ;


async function authBuyer(req, res, next){

    const token = req.cookies.token ;

    if(!token){
        return res.status(403).json({message:"unauthorized"})
    }

    try{

        const decoded = jwt.verify(token , process.env.JWT_SECRET) ;

        if(decoded.role != 'buyer'){
            return res.status(403).json({message:"Bhai tu Seller Hai"}) ;
        }

        req.user = decoded

        next() ;


    }
    catch(err){
        console.log(err);
        res.status(500).json({message:err.message}) ;
    }

}


async function authSeller(req, res, next){

    const token = req.cookies.token ;

    if(!token){
        return res.status(403).json({message:"unauthorized"})
    }

    try{

        const decoded = jwt.verify(token , process.env.JWT_SECRET) ;

        console.log(decoded.role);

        if(decoded.role != 'seller'){
            return res.status(403).json({message:"Bhai tu Khrid naa"}) ;
        }
        
        req.user = decoded

        next() ;


    }
    catch(err){
        console.log(err);
        res.status(500).json({message:err.message}) ;
    }

}

module.exports = {authBuyer, authSeller}