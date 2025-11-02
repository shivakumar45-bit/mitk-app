const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  gmail: { type: String, required: true, unique: true },
  usn: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const User = mongoose.model("users", userSchema);
module.exports = User;
