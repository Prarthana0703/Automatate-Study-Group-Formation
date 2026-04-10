import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema({
  userId: String,
  groupId: String,
  joined: Boolean,
  rating: Number,
  timeSpent: Number
});

export default mongoose.model("Interaction", interactionSchema);