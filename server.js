import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import groupRoutes from "./routes/Group.js";
import recommendRoutes from "./routes/recommend.js";
import dashboardRoutes from "./routes/dashboard.js";

dotenv.config();

const app = express();


// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());


// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/recommend", recommendRoutes);
app.use("/api/dashboard", dashboardRoutes);


// ✅ TEST ROUTE (VERY IMPORTANT FOR DEBUG)
app.get("/", (req, res) => {
  res.send("🚀 API is running...");
});


// ✅ DEBUG ROUTES (optional but helpful)
console.log("authRoutes:", !!authRoutes);
console.log("groupRoutes:", !!groupRoutes);
console.log("recommendRoutes:", !!recommendRoutes);
console.log("dashboardRoutes:", !!dashboardRoutes);


// ✅ DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err));



// ✅ ERROR HANDLER (VERY IMPORTANT)
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({ error: "Something went wrong" });
});


// ✅ START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});