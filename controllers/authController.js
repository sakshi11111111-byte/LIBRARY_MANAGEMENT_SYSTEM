// =======================================================
// controllers/authController.js
// User Authentication Controller
// Handles User Registration and Login
// =======================================================


// ==============================
// Import Required Packages
// ==============================

// Import User Model
const User = require("../models/User");

// Import bcrypt for password hashing
const bcrypt = require("bcrypt");

// Import JWT for token generation
const jwt = require("jsonwebtoken");


// =======================================================
// Register User
// =======================================================

const registerUser = async (req, res) => {

    try {

        // Get data from request body
        const { username, email, password, role } = req.body;

        // ==============================
        // Validation
        // ==============================

        // Check if required fields are empty
        if (!username || !email || !password) {

            return res.status(400).json({

                success: false,

                message: "Please fill all required fields"

            });

        }


        // ==============================
        // Check Duplicate Email
        // ==============================

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({

                success: false,

                message: "Email already exists"

            });

        }


        // ==============================
        // Hash Password
        // ==============================

        // Generate salt
        const salt = await bcrypt.genSalt(10);

        // Hash password
        const hashedPassword = await bcrypt.hash(password, salt);


        // ==============================
        // Create New User
        // ==============================

        const newUser = await User.create({

            username,

            email,

            password: hashedPassword,

            role

        });


        // ==============================
        // Success Response
        // ==============================

        res.status(201).json({

            success: true,

            message: "User Registered Successfully",

            data: {

                id: newUser._id,

                username: newUser.username,

                email: newUser.email,

                role: newUser.role

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// =======================================================
// Login User
// =======================================================

const loginUser = async (req, res) => {

    try {

        // Get email and password
        const { email, password } = req.body;

        // ==============================
        // Validation
        // ==============================

        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message: "Email and Password are required"

            });

        }


        // ==============================
        // Check User
        // ==============================

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email or Password"

            });

        }


        // ==============================
        // Compare Password
        // ==============================

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email or Password"

            });

        }


       
        // Generate JWT Token
       

    const token = jwt.sign(

            {

                id: user._id,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );


        // Login Success
     
        res.status(200).json({

            success: true,

            message: "Login Successful",

            token,

            user: {

                id: user._id,

                username: user.username,

                email: user.email,

                role: user.role

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// Export Controller Functions


module.exports = {

    registerUser,

    loginUser

};