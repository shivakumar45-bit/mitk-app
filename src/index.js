require("dotenv").config();
const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const User = require("./userModel");
require("./config"); // connect MongoDB

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set("view engine", "ejs");
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => res.render("login"));
app.get("/signup", (req, res) => res.render("signup"));
app.get("/home", (req, res) => res.render("home"));

// Signup
app.post("/signup", async (req, res) => {
  try {
    const { username, gmail, usn, phone, password } = req.body;
    const existingUser = await User.findOne({
      $or: [{ username }, { gmail }, { usn }, { phone }]
    });

    if (existingUser) {
      return res.send("User already exists with one of these details!");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      gmail,
      usn,
      phone,
      password: hashedPassword
    });

    await newUser.save();
    res.send("Signup successful! You can now login.");
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).send("Error during signup");
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Allow login by username, gmail, usn, or phone
    const user = await User.findOne({
      $or: [
        { username },
        { gmail: username },
        { usn: username },
        { phone: username }
      ]
    });

    if (!user) return res.send("User not found!");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("Wrong password!");

    res.render("home", { user });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).send("Login failed");
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
