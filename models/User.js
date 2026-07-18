// =======================================================
// models/User.js
// User Schema
// =======================================================


// ==============================
// Import Mongoose
// ==============================

// Import mongoose package
const mongoose = require("mongoose");


// ==============================
// Create User Schema
// ==============================

// Define the structure of the User document
const userSchema = new mongoose.Schema(

    {

        // User Name
        username: {

            type: String,

            required: [true, "Username is required"],

            trim: true

        },


        // User Email
        email: {

            type: String,

            required: [true, "Email is required"],

            unique: true,

            lowercase: true,

            trim: true

        },


        // User Password
        password: {

            type: String,

            required: [true, "Password is required"]

        },


        // User Role
        role: {

            type: String,

            enum: ["Admin", "User"],

            default: "User"

        }

    },

    // Automatically adds createdAt and updatedAt
    {
        timestamps: true
    }

);


// ==============================
// Create Model
// ==============================

// Create User model
const User = mongoose.model("User", userSchema);


// ==============================
// Export Model
// ==============================

// Export User model
module.exports = User;