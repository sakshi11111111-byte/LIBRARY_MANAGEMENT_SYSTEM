


// =======================================================
// middleware/adminMiddleware.js
// Admin Authorization Middleware
// Allows only Admin users to access specific routes
// =======================================================

// Admin Middleware
const adminMiddleware = (req, res, next) => {

    try {

        // Check if user information exists
        if (!req.user) {

            return res.status(401).json({

                success: false,

                message: "Unauthorized. Please login first."

            });

        }

        // Check user role
        if (req.user.role !== "Admin") {

            return res.status(403).json({

                success: false,

                message: "Access Denied. Admin Only."

            });

        }

        // User is Admin
        next();

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// Export Middleware
module.exports = adminMiddleware;