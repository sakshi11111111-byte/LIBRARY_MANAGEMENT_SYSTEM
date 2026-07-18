

// Mongoose is used to connect Node.js with MongoDB
const mongoose = require("mongoose");




// Async function because database connection takes time
const connectDB = async () => {

    try {

        // Connect to MongoDB Atlas
        await mongoose.connect(process.env.URI);

        // Success Message
      
        console.log("Database Connected Successfully");
       
        

    } catch (error) {

        // Print Error Message
        console.error("====================================");
        console.error("❌ MongoDB Connection Failed");
        console.error(error.message);
        console.error("====================================");

        // Stop the application if database connection fails
        process.exit(1);

    }

};



// Export the function so server.js can use it
module.exports = connectDB;