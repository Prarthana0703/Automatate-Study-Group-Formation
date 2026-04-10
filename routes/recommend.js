import express from "express";
import Group from "../models/Group.js";

import { getEmbedding, generateExplanation } from "../services/LLM.js";
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId, goal } = req.body;
    console.log("HEADERS:", req.headers);
    // ✅ validation
    if (!goal) {
      return res.status(400).json({ error: "Goal is required" });
    }

    // ✅ get embedding
    const userEmbedding = await getEmbedding(goal);

    // ✅ fetch groups
    const groups = await Group.find();

    let results = [];

    for (let g of groups) {
      let llmScore = 0;

      // ✅ prevent crash if embedding missing
      if (!g.embedding) continue;

      for (let i = 0; i < userEmbedding.length; i++) {
        if (userEmbedding[i] === 1 && g.embedding[i] === 1) {
          llmScore = 1;
          break; // 🔥 optimization
        }
      }

      results.push({
        group: g,
        score: llmScore
      });
    }

    // ✅ sort
    results.sort((a, b) => b.score - a.score);

    const top = results.slice(0, 3);

    // ✅ add explanation safely
    for (let item of top) {
      try {
        item.explanation = await generateExplanation(goal, item.group);
      } catch (err) {
        item.explanation = "Good match for your goal.";
      }
    }

    res.json(top);

  } catch (err) {
    console.error("Recommendation error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;