import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Auth API is working" });
});

export default router;
