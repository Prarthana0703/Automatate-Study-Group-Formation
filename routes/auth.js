import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();


// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    console.log("REGISTER HIT");
    console.log("BODY:", req.body);

    const { name, email, password } = req.body;

    const existing = await User.findOne({
      email: email.toLowerCase()
    });

    if (existing) {
      console.log("USER ALREADY EXISTS");
      return res.status(400).json("User already exists");
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed
    });

    console.log("USER SAVED:", user);

    res.json("Registered successfully");

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json("Server error");
  }
});


// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    console.log("LOGIN HIT");

    const { email, password } = req.body;

    console.log("EMAIL:", email);

    const user = await User.findOne({
      email: email.toLowerCase()
    });

    console.log("USER:", user);

    if (!user) {
      return res.status(404).json("User not found");
    }

    const valid = await bcrypt.compare(password, user.password);
    console.log("PASSWORD MATCH:", valid);

    if (!valid) {
      return res.status(400).json("Wrong password");
    }

    // ✅ FIXED TOKEN (with expiry)
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json("Server error");
  }
});


// ================= GET USER (FIXED) =================
router.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("AUTH HEADER:", authHeader);

    // ❌ if no token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json("User not logged in");
    }

    // ✅ extract token properly
    const token = authHeader.split(" ")[1];

    // ✅ verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("DECODED:", decoded);

    // ✅ get user
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json("User not found");
    }

    res.json(user);

  } catch (err) {
    console.log("TOKEN ERROR:", err.message);
    res.status(401).json("Invalid token");
  }
});


// ================= OPTIONAL MIDDLEWARE (BEST PRACTICE) =================
export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json("Not authorized");
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (err) {
    return res.status(401).json("Invalid token");
  }
};


export default router;