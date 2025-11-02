const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/login_users")
  .then(() => console.log("✅ Database connected Successfully"))
  .catch((err) => console.log("❌ Database connection failed:", err));
