import express from "express";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from "../services/propertyService.js";

const router = express.Router();

// GET all properties
router.get("/", async (req, res) => {
  try {
    const { location, pricePerNight } = req.query;
    const properties = await getAllProperties({ location, pricePerNight });

    if (!properties || properties.length === 0) {
      return res.status(404).json({ error: "No properties found" });
    }

    return res.status(200).json(properties);
  } catch (err) {
    console.error("GET /properties error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET property by ID
router.get("/:id", async (req, res) => {
  try {
    const property = await getPropertyById(req.params.id);
    return property
      ? res.status(200).json(property)
      : res.status(404).json({ error: "Property not found" });
  } catch (err) {
    console.error("GET /properties/:id error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// CREATE property
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      pricePerNight,
      bedroomCount,
      bathRoomCount,
      maxGuestCount,
      rating,
      hostId,
    } = req.body;

    if (
      !title ||
      !description ||
      !location ||
      pricePerNight === undefined ||
      bedroomCount === undefined ||
      bathRoomCount === undefined ||
      maxGuestCount === undefined ||
      rating === undefined ||
      !hostId
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const created = await createProperty({
      title,
      description,
      location,
      pricePerNight,
      bedroomCount,
      bathRoomCount,
      maxGuestCount,
      rating,
      hostId,
    });

    return res.status(201).json(created);
  } catch (err) {
    console.error("POST /properties error:", err);
    return res.status(500).json({ error: "Failed to create property" });
  }
});

// UPDATE property
router.put("/:id", async (req, res) => {
  try {
    const updated = await updateProperty(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Property not found" });
    console.error("PUT /properties/:id error:", err);
    return res.status(400).json({ error: "Update failed" });
  }
});

// DELETE property
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await deleteProperty(req.params.id);
    return res.status(200).json({ message: "Property deleted", deleted });
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Property not found" });
    console.error("DELETE /properties/:id error:", err);
    return res.status(500).json({ error: "Delete failed" });
  }
});

export default router;
