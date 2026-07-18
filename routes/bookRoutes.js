// =======================================================
// routes/bookRoutes.js
// Book Routes
// =======================================================

// Import Express
const express = require("express");

// Create Router
const router = express.Router();

// Import Book Controller
const {
    addBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
} = require("../controllers/bookController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Book Routes

// Add Book
// POST /api/books
router.post("/add",authMiddleware,adminMiddleware, addBook);

// Get All Books
// GET /api/books
router.get("/getall", authMiddleware,getAllBooks);

// Get Book By ID
// GET /api/books/:id
router.get("/byId/:id", authMiddleware,getBookById);

// Update Book
// PUT /api/books/:id
router.put("/update/:id", authMiddleware,adminMiddleware,updateBook);

// Delete Book
// DELETE /api/books/:id
router.delete("/delete/:id",authMiddleware,adminMiddleware, deleteBook);



// Export Router
module.exports = router;