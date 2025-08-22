import express from "express";
import {
  getAllHosts,
  getHostById,
  updateHost,
  getHostByUsername,
} from "../services/hostService.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { name } = req.query;
    const hosts = await getAllHosts({ name });

    if (!hosts || hosts.length === 0) {
      return res.status(404).json({ error: "No hosts found" });
    }

    return res.status(200).json(hosts);
  } catch (err) {
    console.error("GET /hosts error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const host = await getHostById(req.params.id);
    return host
      ? res.status(200).json(host)
      : res.status(404).json({ error: "Host not found" });
  } catch (err) {
    console.error("GET /hosts/:id error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/username/:username", async (req, res) => {
  try {
    const host = await getHostByUsername(req.params.username);
    if (!host) {
      return res.status(404).json({ error: "Host not found" });
    }
    res.json(host);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      name,
      phoneNumber,
      pictureUrl,
      aboutMe,
    } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ error: "Username, email and password are required" });
    }

    const created = await prisma.host.create({
      data: {
        username,
        email,
        password,
        name,
        phoneNumber,
        pictureUrl,
        aboutMe,
      },
    });

    return res.status(201).json(created);
  } catch (err) {
    console.error("POST /hosts error:", err);
    return res
      .status(400)
      .json({ error: "Something went wrong creating this host" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await updateHost(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (err) {
    if (err?.code === "P2025")
      return res.status(404).json({ error: "Host not found" });
    console.error("PUT /hosts/:id error:", err);
    return res.status(400).json({ error: "Update failed" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await prisma.host.delete({ where: { id } });
    res.status(200).json({ message: "Host deleted", deleted });
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Host not found" });
    }
    console.error("DELETE /hosts/:id error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

export default router;
