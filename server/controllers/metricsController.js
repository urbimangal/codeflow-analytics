// server/controllers/metricsController.js
// Contains the logic for reading and returning metrics data.
// In a real app, this would query a database. Here we use a JSON file.

const metricsData = require("../data/metrics.json");

// GET /api/metrics
// Returns the full metrics object: summary, history, and insights
const getAllMetrics = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: metricsData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to load metrics data",
      error: error.message,
    });
  }
};

// GET /api/metrics/summary
// Returns only the current sprint summary (the five metric cards)
const getSummary = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: metricsData.summary,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/metrics/history
// Returns the sprint-by-sprint historical data used in charts
const getHistory = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: metricsData.history,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/metrics/insights
// Returns AI-generated insights and recommendations
const getInsights = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: metricsData.insights,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllMetrics, getSummary, getHistory, getInsights };
