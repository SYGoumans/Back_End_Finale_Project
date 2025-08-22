import express from "express";
import {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
} from "../services/reviewService.js";

const router = express.Router();

// GET all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await getAllReviews();
    return res.status(200).json(reviews);
  } catch (err) {
    console.error("GET /reviews error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET review by ID
router.get("/:id", async (req, res) => {
  try {
    const review = await getReviewById(req.params.id);
    return review
      ? res.status(200).json(review)
      : res.status(404).json({ error: "Review not found" });
  } catch (err) {
    console.error("GET /reviews/:id error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// CREATE review
router.post("/", async (req, res) => {
  try {
    const { comment, userId, propertyId, rating } = req.body;
    
    if (!comment || !userId || !propertyId || rating === undefined) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const created = await createReview({ comment, userId, propertyId, rating });
    return res.status(201).json(created);
  } catch (err) {
    console.error("POST /reviews error:", err);
    return res.status(400).json({ error: "Invalid review data" });
  }
});

// UPDATE review
router.put("/:id", async (req, res) => {
  try {
    const updated = await updateReview(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Review not found" });
    console.error("PUT /reviews/:id error:", err);
    return res.status(400).json({ error: "Update failed" });
  }
});

// DELETE review
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await deleteReview(req.params.id);
    return res.status(200).json({ message: "Review deleted", deleted });
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Review not found" });
    console.error("DELETE /reviews/:id error:", err);
    return res.status(500).json({ error: "Delete failed" });
  }
});

export default router;
