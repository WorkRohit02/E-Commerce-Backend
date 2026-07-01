const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


async function register(req, res) {

    const { username, email, password, role } = req.body;

    const userExist = await userModel.findOne({

        $or: [
            { username: username },
            { email: email }
        ]

    })

    if (userExist) {
        return res.status(400).json({
            message: "User Already Exists"
        })
    }

    const hashPassword = await bcrypt.hash(password, 10);


    const user = new userModel({
        username,
        email,
        password: hashPassword,
        role
    })

    await user.save();

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)


    res.cookie('token', token);
    res.status(200).json({
        message: "User Registered Successfully",
    })


}


async function login(req, res) {

    const { username, email, password } = req.body;

    const user = await userModel.findOne({

        $or: [
            { username: username },
            { email: email }
        ]

    })

    if (!user) {
        return res.status(400).json({ message: "User Doesn't Exist" })
    }

    const isPassword = await bcrypt.compare(password, user.password)


    if (!isPassword) {
        return res.status(400).json({ message: "Password is Incorrect" })
    }


    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)


    res.cookie('token', token);
    res.status(200).json({
        message: "Login Successfully",
        // role: user.role
    })

}



async function logout(req, res) {

    res.clearCookie('token');

    res.status(200).json({
        message: "User Logged Out Successfully"
    })

}



async function profile(req, res) {

    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Not logged in" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userModel = require('../models/user.model');
        const user = await userModel.findById(decoded.id).select('username email propic');

        if (!user) {
            return res.status(401).json({ message: "Not logged in" });
        }

        res.status(200).json({
            user: { id: user._id, username: user.username, email: user.email, role: user.role, propic: user.propic }
        });

    } catch (error) {
        res.status(401).json({ message: "Not logged in" });
    }

}



module.exports = { register, login, logout, profile }