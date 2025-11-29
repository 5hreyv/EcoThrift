import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // will be empty for pure Google accounts
    role: {
      type: String,
      enum: ["buyer", "seller", "both"],
      default: "buyer",
    },
    googleId: { type: String }, // for Google login later
    avatar: { type: String },   // optional profile image
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
