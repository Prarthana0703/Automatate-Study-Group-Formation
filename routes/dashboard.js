import express from "express";
import Group from "../models/Group.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const router = express.Router();


// ================= GET MY GROUPS =================
router.get("/my", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json("No token");
    }

    // ✅ HANDLE BOTH formats (important fix)
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;
    console.log("HEADERS:", req.headers);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id) {
      return res.status(401).json("Invalid token payload");
    }

    console.log("USER ID:", decoded.id);

    // ✅ FIX: ObjectId conversion
    const userId = new mongoose.Types.ObjectId(decoded.id);

    const groups = await Group.find({
      members: userId
    });

    res.json(groups);

  } catch (err) {
    console.log("❌ DASHBOARD ERROR:", err);
    res.status(500).json("Error fetching groups");
  }
});


// ================= JOIN GROUP =================
router.post("/join/:groupId", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json("No token");
    }

    console.log("AUTH HEADER:", authHeader);

    // ✅ HANDLE BOTH formats
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const { groupId } = req.params;

    // ✅ CRITICAL FIX (prevents crash → your 500 error)
    if (!mongoose.Types.ObjectId.isValid(groupId)) {
      return res.status(400).json("Invalid group ID");
    }

    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json("Group not found");
    }

    // ✅ FIX duplicate check
    if (group.members.some(m => m.toString() === userId)) {
      return res.json("Already joined");
    }

    group.members.push(userId);
    await group.save();

    res.json("Joined successfully");

  } catch (err) {
    console.log("❌ JOIN ERROR:", err);
    res.status(500).json("Server error");
  }
});

export default router;