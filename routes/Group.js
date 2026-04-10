import express from "express";
import Group from "../models/Group.js";

const router = express.Router();

// GET ALL GROUPS
router.get("/", async (req, res) => {
  const groups = await Group.find();
  res.json(groups);
});

// CREATE GROUP
router.post("/", async (req, res) => {
  try {
    const group = await Group.create(req.body);
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;