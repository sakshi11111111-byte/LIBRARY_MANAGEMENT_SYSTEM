// =======================================================
// models/Book.js
// Book Schema
// =======================================================


// ==============================
// Import Mongoose
// ==============================

// Import mongoose package
const mongoose = require("mongoose");


// ==============================
// Create Book Schema
// ==============================

// Define the structure of the Book document
const bookSchema = new mongoose.Schema(

    {

        // Book Title
        title: {

            type: String,

            required: [true, "Book title is required"],

            trim: true

        },


        // Book Author
        author: {

            type: String,

            required: [true, "Author name is required"],

            trim: true

        },


        // Book Category
        category: {

            type: String,

            required: [true, "Category is required"],

            trim: true

        },


        // Book ISBN Number
        isbn: {

            type: String,

            required: [true, "ISBN is required"],

            unique: true,

            trim: true

        },


        // Number of Available Copies
        availableCopies: {

            type: Number,

            required: [true, "Available copies are required"],

            default: 1,

            min: [0, "Available copies cannot be negative"]

        }

    },

    // Automatically adds createdAt and updatedAt
    {

        timestamps: true

    }

);



// Create Model=


// Create Book model
const Book = mongoose.model("Book", bookSchema);



// Export Model


// Export Book model
module.exports = Book;