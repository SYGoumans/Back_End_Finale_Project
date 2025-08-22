import express from "express";
import jwt from "jsonwebtoken";
import { getUserByUsername } from "../services/userService.js";

const router = express.Router();
const JWT_SECRET =
  process.env.AUTH_SECRET_KEY ||
  process.env.JWT_SECRET ||
  "dev_secret_change_me_maybe";

router.post("/", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "username and password required" });

    const user = await getUserByUsername(username);
    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    if (password !== user.password) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: "2h" }
    );
    return res.status(200).json({ token });
  } catch (err) {
    console.error("POST /login error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
