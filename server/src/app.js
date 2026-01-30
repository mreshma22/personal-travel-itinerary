import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// CORS (Allow frontend)
app.use(
  cors({
    origin: "http://localhost:5173", // your React app port
    credentials: true,
  })
);

// Parse JSON body (increased limit for AI itineraries)
app.use(express.json({ limit: "5mb" }));

// API Routes
app.use("/api/auth", authRoutes);

// Health Check
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

export default app;
