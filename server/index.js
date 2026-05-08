// server/index.js
// Main entry point for the CodeFlow Analytics backend server

const express = require("express");
const cors = require("cors");
const metricsRouter = require("./routes/metrics");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────────────────────
// Allow requests from the React frontend (running on a different port)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────────────────────
// All metric-related endpoints live under /api/metrics
app.use("/api/metrics", metricsRouter);

// Health check — useful to confirm the server is running
app.get("/", (req, res) => {
  res.json({ message: "CodeFlow Analytics API is running 🚀" });
});

// ── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
