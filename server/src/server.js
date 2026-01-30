import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// 🔥 ALWAYS LOAD ENV FIRST
dotenv.config({ path: new URL('../.env', import.meta.url) });

const app = express();

// --------------------
// DEBUG ENV
// --------------------
console.log("MONGO_URI =", process.env.MONGO_URI);

// --------------------
// MIDDLEWARE
// --------------------
app.use("/api/restaurants", restaurantRoutes);
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// --------------------
// MONGO CONNECT
// --------------------
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI missing");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error("❌ MongoDB error:", err);
    process.exit(1);
  });

// --------------------
// ROUTES
// --------------------
app.use("/api/auth", authRoutes);

// --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
