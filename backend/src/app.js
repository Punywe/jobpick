import express from "express";
import cors from "cors";
import apiRoutes from "./routes/index.js";
import { pool } from "./config/db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "jobpick" });
  } catch (err) {
    next(err);
  }
});

app.use("/api", apiRoutes);

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

export default app;