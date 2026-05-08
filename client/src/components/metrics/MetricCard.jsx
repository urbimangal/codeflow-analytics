// client/src/components/metrics/MetricCard.jsx
// Displays one productivity metric (value, unit, trend, status).
// Used 5 times on the dashboard — once per metric.
//
// Props:
//   label    (string)  — metric display name, e.g. "Lead Time"
//   value    (number)  — current value, e.g. 4.2
//   unit     (string)  — unit label, e.g. "days" or "%"
//   trend    (string)  — change vs last sprint, e.g. "+0.8"
//   direction (string) — "up" or "down"
//   status   (string)  — "good" | "warning" | "danger"
//   description (string) — tooltip-style explanation

import { getStatusColor, getTrendDisplay, formatValue } from "../../utils/formatters";

// Which metrics should show "up = bad" (higher is worse)
const UP_IS_BAD = ["leadTime", "cycleTime", "bugRate"];

const MetricCard = ({ metricKey, label, value, unit, trend, trendDirection, status, description }) => {
  const colors = getStatusColor(status);
  const upIsGood = !UP_IS_BAD.includes(metricKey);
  const trendDisplay = getTrendDisplay(trend, trendDirection, upIsGood);

  return (
    <div className={`card border ${colors.border} relative overflow-hidden group hover:border-indigo-500/40 transition-all duration-200`}>
      {/* Subtle coloured glow in the top-right corner */}
      <div className={`absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-20 ${colors.bg}`} />

      {/* Status dot */}
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <span className={`w-2 h-2 rounded-full mt-0.5 ${
          status === "good" ? "bg-emerald-400" :
          status === "warning" ? "bg-yellow-400" : "bg-red-400"
        }`} />
      </div>

      {/* Big number */}
      <div className="mb-1">
        <span className="text-3xl font-bold text-white tracking-tight">
          {formatValue(value, unit)}
        </span>
        {unit !== "%" && (
          <span className="text-xs text-gray-500 ml-1.5">{unit}</span>
        )}
      </div>

      {/* Trend row */}
      <div className="flex items-center gap-1.5 mt-2">
        <span className={`text-xs font-medium ${trendDisplay.color}`}>
          {trendDisplay.arrow} {trendDisplay.label}
        </span>
        <span className="text-2xs text-gray-600">vs last sprint</span>
      </div>

      {/* Description — shows on hover */}
      <p className="text-2xs text-gray-600 mt-2 line-clamp-2 group-hover:text-gray-500 transition-colors">
        {description}
      </p>
    </div>
  );
};

export default MetricCard;
