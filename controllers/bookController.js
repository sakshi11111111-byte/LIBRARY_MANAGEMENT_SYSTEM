// =======================================================
// controllers/bookController.js
// Book Controller
// Handles all Book CRUD Operations
// =======================================================

// Import Book Model
const Book = require("../models/Book");


// =======================================================
// Add New Book
// =======================================================

const addBook = async (req, res) => {

    try {

        // Get book details from request body
        const {
    title,
    author,
    category,
    isbn,
    availableCopies
} = req.body;
        // Check required fields
        if (!title || !author || !category  ) {

            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });

        }

        // Create new book
        const newBook = await Book.create({
            title,
            author,
            availableCopies,
            category,
            isbn
        });

        res.status(201).json({
            success: true,
            message: "Book Added Successfully",
            data: newBook
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Get All Books

const getAllBooks = async (req, res) => {

    try {

        const books = await Book.find();

        res.status(200).json({
            success: true,
            totalBooks: books.length,
            data: books
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =======================================================
// Get Book By ID
// =======================================================

const getBookById = async (req, res) => {

    try {

        const book = await Book.findById(req.params.id);

        if (!book) {

            return res.status(404).json({
                success: false,
                message: "Book Not Found"
            });

        }

        res.status(200).json({
            success: true,
            data: book
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Update Book


const updateBook = async (req, res) => {

    try {

        const updatedBook = await Book.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!updatedBook) {

            return res.status(404).json({
                success: false,
                message: "Book Not Found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Book Updated Successfully",
            data: updatedBook
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Delete Book


const deleteBook = async (req, res) => {

    try {

        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {

            return res.status(404).json({
                success: false,
                message: "Book Not Found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Book Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Export All Controller Functions


module.exports = {

    addBook,

    getAllBooks,

    getBookById,

    updateBook,

    deleteBook

};