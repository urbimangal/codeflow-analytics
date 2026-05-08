// server/routes/metrics.js
// Defines the API endpoints for metrics data.
// Express Router keeps route definitions clean and separate from logic.

const express = require("express");
const router = express.Router();
const {
  getAllMetrics,
  getSummary,
  getHistory,
  getInsights,
} = require("../controllers/metricsController");

// GET /api/metrics           → all data in one call (used by the dashboard)
router.get("/", getAllMetrics);

// GET /api/metrics/summary   → just the 5 current metric values
router.get("/summary", getSummary);

// GET /api/metrics/history   → sprint-by-sprint historical arrays for charts
router.get("/history", getHistory);

// GET /api/metrics/insights  → AI-generated insights + recommendations
router.get("/insights", getInsights);

module.exports = router;
