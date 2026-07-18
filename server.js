
// server.js
// Main Entry Point of the Library Management System

// Import Required Packages


// Import Express framework
const express = require("express");

// Import dotenv package to read environment variables from .env file
require("dotenv").config();

// Import MongoDB Connection Function
const connectDB = require("./config/db");

// Import Authentication Routes
const authRoutes = require("./routes/authRoutes");



// (We will import bookRoutes later)
const bookRoutes = require("./routes/bookRoutes");



// Connect MongoDB Database


connectDB();



// Create Express Application


const app = express();



// Middleware


// Parse JSON request body
app.use(express.json());



// Default Route


app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Library Management System API is Running Successfully"
    });
});



// Routes


// Authentication Routes
app.use("/api/auth", authRoutes);

app.use("/api/books", bookRoutes);

// Book Routes (Enable after creating bookRoutes.js)
// app.use("/api/books", bookRoutes);



// Handle Invalid Routes


app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});



// Read PORT Number


const PORT = process.env.PORT || 5000;



// Start Server


app.listen(PORT, () => {
    
    console.log(`Server is running on Port ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    
});