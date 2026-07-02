require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

    console.log("✅ MongoDB Connected");

    const existing = await User.findOne({ email: "admin@cooppro.com" });

    if (existing) {
        console.log("⚠️ Admin already exists");
        process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new User({
        name: "Super Admin",
        email: "admin@cooppro.com",
        password: hashedPassword,
        role: "admin"
    });

    await admin.save();

    console.log("🚀 Admin created successfully!");
    console.log("📧 Email: admin@cooppro.com");
    console.log("🔑 Password: admin123");

    process.exit();

})
.catch(err => {
    console.error("❌ Error:", err.message);
});