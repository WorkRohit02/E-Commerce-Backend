const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { sendVerificationEmail } = require('../services/email.service')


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

    const verificationToken = jwt.sign({
        id: user._id,
        purpose: 'email-verification'
    }, process.env.JWT_SECRET, { expiresIn: '1d' })

    user.emailVerificationToken = verificationToken;
    await user.save();

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    const verificationUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}`;
    await sendVerificationEmail(user, verificationUrl);

    res.cookie('token', token);
    res.status(200).json({
        message: "User Registered Successfully",
        emailVerificationSent: true
    })


}


async function verifyEmail(req, res) {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(400).json({ message: 'Verification token is required' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.purpose !== 'email-verification') {
            return res.status(400).json({ message: 'Invalid verification token' });
        }

        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.isEmailVerified) {
            return res.status(200).json({ message: 'Email already verified' });
        }

        if (user.emailVerificationToken !== token) {
            return res.status(400).json({ message: 'Invalid verification token' });
        }

        user.isEmailVerified = true;
        user.emailVerificationToken = null;
        await user.save();

        res.status(200).json({ message: 'Email verified successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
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
        const user = await userModel.findById(decoded.id).select('username email role propic');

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



module.exports = { register, login, logout, profile, verifyEmail }