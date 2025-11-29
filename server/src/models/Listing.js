import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    category: String,
    condition: String,
    // NEW: array of image URLs (max 5 in frontend)
    images: [{ type: String }],
    // keep a primary image for older code / convenience
    imageUrl: String,
    location: String,
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Listing", listingSchema);
