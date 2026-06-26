//  const User = require("../model/User");
//  const bcrypt = require('bcryptjs');
//  const jwt = require('jsonwebtoken');
//  const sendEmail = require('../utils/sendEmail');


// const generateToken = (id) => {
//     return jwt.sign({ id }, process.env.JWT_SECRET, {expiresIn: '30d'});

// }

//  //Register a new User
//  const registerUser = async (req, res) => {
//     const { name, email, password} = req.body;
//     try{
//          const existingUser = await User.findOne({ email});
//          if(existingUser){
//             return res.status(400).json({message: 'User already exists'});

//          }
//          const salt = await bcrypt.genSalt(10);
//          const hashedPassword = await bcrypt.hash(password, salt);


//          const newUser = new User.create({ name, email, password: hashedPassword });
//          if(user) {
//             const otp = Math.floor(100000 + Math.random()*900000).toString();

//             const message = `
//             Welcome to buyNest, ${name}! Thank you for registration.
//             Your OTP for buyNest registration is: ${otp}`;

//             await sendEmail(email, 'Welcome to buyNest - Your OTP for Registration', message);

//             res.status(201).json({
//                  _id: user_id,
//                 name: user.name,
//             email: user.email,
//                 role: user.role,
//             token: generateToken(user._id)
//         });

//          }
//          else{
//             res.status(400).json({ message: 'Invalid user data' });
//          }

//     }catch (error) {
//         res.status(500).json({ message: 'Server error' });
//     }
//  };

//  //Login User
//  const loginUser = async(req, res) => {
//   try{
//       const user = await User.find({email});
//     if(user && (await bcrypt.compare(password, user.password))){
//         res.json({
//             _id: user._id,
//             name: user.name,
//             email: user.email,
//             role: user.role,
//             token: generateToken(user._id)
//         });
//     }
//     else{
//         res.status(400).json({message: 'Invalid email or password'});
//     } 
// }catch (error){
// res.status(500).json({ message: 'Server error'});
//     }
//  };

//  const getUsers = async (req, res) =>{
//     try{
//         const users = await User.find({}.select('-password'));
//         res.json(users);

//     }
//     catch (error){
//         res.status(500).json({message: 'Server error'});
//     }
//  };

//  module.exports = {
//     registerUser,
//     loginUser,
//     getUsers,
//  }
const User = require("../model/User");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');


const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
}

// Register a new User
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({ name, email, password: hashedPassword });

        if (user) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();

            const message = `
            Welcome to buyNest, ${name}! Thank you for registration.
            Your OTP for buyNest registration is: ${otp}`;

            await sendEmail(email, 'Welcome to buyNest - Your OTP for Registration', message);

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Login User
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers,
}