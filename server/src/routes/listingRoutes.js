import express from "express";
import Listing from "../models/Listing.js";
import { protect } from "../middleware/authMiddleware.js";

export default function createListingRoutes(io) {
  const router = express.Router();

  router.post("/", protect, async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      category,
      condition,
      images,   // <-- array from frontend
      location,
    } = req.body;

    const normalizedImages = Array.isArray(images) ? images.slice(0, 5) : [];

    const listing = await Listing.create({
      title,
      description,
      price,
      category,
      condition,
      images: normalizedImages,
      imageUrl: normalizedImages[0] || null, // primary image
      location,
      seller: req.user.id,
    });

    if (req.io) {
      req.io.emit("new_listing", listing);
    }

    res.status(201).json(listing);
  } catch (err) {
    console.error("Create listing error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


  router.get("/", async (req, res) => {
    try {
      const listings = await Listing.find().sort({ createdAt: -1 });
      res.json(listings);
    } catch (err) {
      res.status(500).json({ message: "Server error", error: err.message });
    }
  });

  router.get("/:id", async (req, res) => {
    try {
      const listing = await Listing.findById(req.params.id);
      if (!listing) return res.status(404).json({ message: "Listing not found" });
      res.json(listing);
    } catch (err) {
      res.status(500).json({ message: "Server error", error: err.message });
    }
  });

  return router;
}
