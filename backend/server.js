require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/auth");

const User = require("./models/User");
const bcrypt = require("bcrypt");

const app = express();

// =======================
// MIDDLEWARES
// =======================
app.use(cors({
    origin: "*",
    credentials: true
}));

app.use(express.json());

// =======================
// TEST ROUTE
// =======================
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "CoopPro Backend API is Running 🚀"
    });
});

// =======================
// AUTH ROUTES
// =======================
app.use("/api/auth", authRoutes);

// =======================
// ADMIN CHECK
// =======================
function isAdmin(req, res, next) {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin only"
        });
    }
    next();
}

// =======================
// ADMIN ROUTE TEST
// =======================
app.get("/api/admin", authMiddleware, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Access granted 🔐",
        user: req.user
    });
});

// =======================
// USERS - READ
// =======================
app.get("/api/users", authMiddleware, isAdmin, async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.json({
            success: true,
            users
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

// =======================
// USERS - CREATE
// =======================
app.post("/api/users", authMiddleware, isAdmin, async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: role || "user"
        });

        await newUser.save();

        res.json({
            success: true,
            message: "User created successfully",
            user: newUser
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

// =======================
// USERS - DELETE
// =======================
app.delete("/api/users/:id", authMiddleware, isAdmin, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

// =======================
// START SERVER (DEPLOY SAFE)
// =======================
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
})
.catch(err => {
    console.error("❌ MongoDB Error:", err.message);
});