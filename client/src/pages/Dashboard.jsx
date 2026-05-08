import useMetrics from "../hooks/useMetrics";

import Navbar from "../components/layout/Navbar";

import MetricCard from "../components/metrics/MetricCard";
import MetricChart from "../components/metrics/MetricChart";

import InsightCard from "../components/insights/InsightCard";
import RecommendationCard from "../components/insights/RecommendationCard";

import SectionHeader from "../components/ui/SectionHeader";
import Loader from "../components/ui/Loader";
import ErrorBanner from "../components/ui/ErrorBanner";

// ─────────────────────────────────────────────────────────────
// Helper Function: Convert history data for Recharts
// ─────────────────────────────────────────────────────────────
const buildChartData = (history = {}, keys = []) => {
  if (!history?.sprints) return [];

  return history.sprints.map((sprint, index) => {
    const row = { sprint };

    keys.forEach((key) => {
      row[key] = history[key]?.[index] || 0;
    });

    return row;
  });
};

const Dashboard = () => {
  const { metrics, loading, error } = useMetrics();

  // ───────────────────────────────────────────────────────────
  // Loading State
  // ───────────────────────────────────────────────────────────
  if (loading) {
    return (
      <>
        <Navbar />
        <Loader />
      </>
    );
  }

  // ───────────────────────────────────────────────────────────
  // Error State
  // ───────────────────────────────────────────────────────────
  if (error) {
    return (
      <>
        <Navbar />
        <ErrorBanner message={error} />
      </>
    );
  }

  // ───────────────────────────────────────────────────────────
  // Safety Check
  // ───────────────────────────────────────────────────────────
  if (!metrics) {
    return (
      <div className="text-white p-10 text-xl">
        Loading dashboard...
      </div>
    );
  }

  // ───────────────────────────────────────────────────────────
  // Safe Data Access
  // ───────────────────────────────────────────────────────────
  const summary = metrics?.summary || {};
  const history = metrics?.history || {};
  const insights = metrics?.insights || {};

  // ───────────────────────────────────────────────────────────
  // Chart Data
  // ───────────────────────────────────────────────────────────
  const leadCycleData = buildChartData(history, [
    "leadTime",
    "cycleTime",
  ]);

  const bugRateData = buildChartData(history, [
    "bugRate",
  ]);

  const deployPRData = buildChartData(history, [
    "deploymentFrequency",
    "prThroughput",
  ]);

  // ───────────────────────────────────────────────────────────
  // Metric Cards
  // ───────────────────────────────────────────────────────────
  const metricOrder = [
    { key: "leadTime", label: "Lead Time" },
    { key: "cycleTime", label: "Cycle Time" },
    { key: "bugRate", label: "Bug Rate" },
    { key: "deploymentFrequency", label: "Deploy Frequency" },
    { key: "prThroughput", label: "PR Throughput" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0b1120] text-white">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="w-full px-6 lg:px-10 py-8 space-y-10">

        {/* ===================================================== */}
        {/* Metric Cards Section */}
        {/* ===================================================== */}
        <section>
          <SectionHeader
            title="Current Sprint Metrics"
            subtitle="Sprint 12 · Compared to Sprint 11"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 mt-6">

            {metricOrder.map(({ key, label }) => {
              const metric = summary?.[key] || {};

              return (
                <MetricCard
                  key={key}
                  metricKey={key}
                  label={label}
                  value={metric?.value || 0}
                  unit={metric?.unit || ""}
                  trend={metric?.trend || ""}
                  trendDirection={metric?.trendDirection || "neutral"}
                  status={metric?.status || "Average"}
                  description={metric?.description || ""}
                />
              );
            })}

          </div>
        </section>

        {/* ===================================================== */}
        {/* Historical Trends */}
        {/* ===================================================== */}
        <section>
          <SectionHeader
            title="Historical Trends"
            subtitle="Last 8 Sprints"
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">

            {/* Lead Time Chart */}
            <MetricChart
              type="bar"
              title="Lead Time vs Cycle Time"
              data={leadCycleData}
              yUnit="d"
              dataKeys={[
                {
                  key: "leadTime",
                  color: "#818cf8",
                  label: "Lead Time",
                },
                {
                  key: "cycleTime",
                  color: "#34d399",
                  label: "Cycle Time",
                },
              ]}
            />

            {/* Bug Rate Chart */}
            <MetricChart
              type="line"
              title="Bug Rate Over Time"
              data={bugRateData}
              yUnit="%"
              dataKeys={[
                {
                  key: "bugRate",
                  color: "#f87171",
                  label: "Bug Rate",
                },
              ]}
            />

          </div>
        </section>

        {/* ===================================================== */}
        {/* Deployment + PR Throughput */}
        {/* ===================================================== */}
        <section>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {/* Deployment Chart */}
            <MetricChart
              type="line"
              title="Deployment Frequency & PR Throughput"
              data={deployPRData}
              yUnit=""
              dataKeys={[
                {
                  key: "deploymentFrequency",
                  color: "#60a5fa",
                  label: "Deployments",
                },
                {
                  key: "prThroughput",
                  color: "#a78bfa",
                  label: "PR Throughput",
                },
              ]}
            />

            {/* DORA Summary */}
            <div className="rounded-2xl border border-gray-800 bg-[#111827] p-6 shadow-lg">

              <h3 className="text-lg font-semibold mb-5">
                DORA Benchmark Summary
              </h3>

              <div className="space-y-4 text-sm text-gray-300">

                <div className="flex justify-between">
                  <span>Deployment Frequency</span>
                  <span className="text-emerald-400 font-medium">
                    Elite
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Lead Time</span>
                  <span className="text-blue-400 font-medium">
                    High
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Failure Rate</span>
                  <span className="text-yellow-400 font-medium">
                    Medium
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Recovery Time</span>
                  <span className="text-emerald-400 font-medium">
                    Elite
                  </span>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ===================================================== */}
        {/* AI Insights */}
        {/* ===================================================== */}
        <section>

          <SectionHeader
            title="AI Insights & Recommendations"
            subtitle="Generated from sprint metrics"
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">

            <InsightCard
              summary={insights?.summary || ""}
              bottlenecks={insights?.bottlenecks || []}
            />

            <RecommendationCard
              recommendations={insights?.recommendations || []}
            />

          </div>

        </section>

        {/* ===================================================== */}
        {/* Footer */}
        {/* ===================================================== */}
        <footer className="text-center text-xs text-gray-500 py-4">
          CodeFlow Analytics · Built with React + Express
        </footer>

      </div>
    </div>
  );
};

export default Dashboard;

