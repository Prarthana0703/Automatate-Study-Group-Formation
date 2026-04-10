import mongoose from "mongoose";

const groupSchema = new mongoose.Schema({
  name: String,
  description: String,
  embedding: [Number],

  members: [
    { type: String } // store userId like "123"
  ],

  level: String,
  time: String
});

export default mongoose.model("Group", groupSchema);