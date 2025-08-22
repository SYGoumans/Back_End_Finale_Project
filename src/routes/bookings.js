import express from "express";
import {
  getAllBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../services/bookingService.js";

const router = express.Router();

// GET all
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;
    const bookings = await getAllBookings({ userId });
    return res.status(200).json(bookings);
  } catch (err) {
    console.error("GET /bookings error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET booking by ID
router.get("/:id", async (req, res) => {
  try {
    const booking = await getBookingById(req.params.id);
    return booking
      ? res.status(200).json(booking)
      : res.status(404).json({ error: "Booking not found" });
  } catch (err) {
    console.error("GET /bookings/:id error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// CREATE booking
router.post("/", async (req, res) => {
  try {
    const {
      checkinDate,
      checkoutDate,
      userId,
      propertyId,
      numberOfGuests,
      totalPrice,
      bookingStatus,
    } = req.body;

    if (!checkinDate || !checkoutDate || !userId || !propertyId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const created = await createBooking({
      checkinDate,
      checkoutDate,
      userId,
      propertyId,
      numberOfGuests,
      totalPrice,
      bookingStatus,
    });

    return res.status(201).json(created);
  } catch (err) {
    console.error("POST /bookings error:", err);
    return res.status(400).json({ error: "Invalid booking data" });
  }
});

// UPDATE booking
router.put("/:id", async (req, res) => {
  try {
    const updated = await updateBooking(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Booking not found" });
    console.error("PUT /bookings/:id error:", err);
    return res.status(400).json({ error: "Update failed" });
  }
});

// DELETE booking
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await deleteBooking(req.params.id);
    return res.status(200).json({ message: "Booking deleted", deleted });
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Booking not found" });
    console.error("DELETE /bookings/:id error:", err);
    return res.status(500).json({ error: "Delete failed" });
  }
});

export default router;
