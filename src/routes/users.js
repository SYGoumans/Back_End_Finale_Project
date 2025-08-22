import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByUsername,
} from "../services/userService.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

// GET /users?username=...
router.get("/", async (req, res) => {
  try {
    const { username } = req.query;
    const users = await getAllUsers({ username });

    if (!users || users.length === 0) {
      return res.status(404).json({ error: "No users found" });
    }

    return res.status(200).json(users);
  } catch (err) {
    console.error("GET /users error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /users/:id
router.get("/:id", async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    return user
      ? res.status(200).json(user)
      : res.status(404).json({ error: "User not found" });
  } catch (err) {
    console.error("GET /users/:id error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET /users/username/:username
router.get("/username/:username", async (req, res) => {
  try {
    const user = await getUserByUsername(req.params.username);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /users
router.post("/", async (req, res) => {
  try {
    const { username, email, password, name, phoneNumber, pictureUrl } =
      req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ error: "Username, email and password are required" });
    }

    const exists = await prisma.user.findFirst({
      where: { username },
    });

    if (exists) {
      return res.status(400).json({ error: "Username already exists" });
    }

    const created = await prisma.user.create({
      data: {
        username,
        email,
        password,
        name,
        phoneNumber,
        pictureUrl,
      },
    });

    console.log("User created:", created);

    return res.status(201).json(created);
  } catch (err) {
    console.error("POST /users error:", err);
    return res.status(500).json({ error: err.message });
  }
});

// PUT /users/:id
router.put("/:id", async (req, res) => {
  try {
    const updated = await updateUser(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (err) {
    if (err?.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    console.error("PUT /users/:id error:", err);
    return res.status(400).json({ error: "Update failed" });
  }
});

// DELETE /users/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await deleteUser(req.params.id);
    return res.status(200).json({ message: "User deleted", deleted });
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "User not found" });
    console.error("DELETE /users/:id error:", err);
    return res.status(500).json({ error: "Delete failed" });
  }
});

export default router;
