// client/src/utils/formatters.js
// Small helper functions for formatting numbers and labels consistently.

// Format a metric value — keeps decimals clean
export const formatValue = (value, unit) => {
  if (unit === "%") return `${value}%`;
  if (Number.isInteger(value)) return value;
  return parseFloat(value).toFixed(1);
};

// Return Tailwind color classes based on status string from the API
export const getStatusColor = (status) => {
  switch (status) {
    case "good":    return { text: "text-emerald-400", bg: "bg-emerald-900/30", border: "border-emerald-800/40" };
    case "warning": return { text: "text-yellow-400",  bg: "bg-yellow-900/30",  border: "border-yellow-800/40"  };
    case "danger":  return { text: "text-red-400",     bg: "bg-red-900/30",     border: "border-red-800/40"    };
    default:        return { text: "text-gray-400",    bg: "bg-gray-800",       border: "border-gray-700"      };
  }
};

// Return an arrow + color based on trend direction and whether up is good
export const getTrendDisplay = (trend, trendDirection, upIsGood = true) => {
  const isPositive = trendDirection === "up";
  const isGood = upIsGood ? isPositive : !isPositive;
  return {
    arrow: isPositive ? "↑" : "↓",
    color: isGood ? "text-emerald-400" : "text-red-400",
    label: trend,
  };
};

// Map metric key names to human-friendly display labels
export const METRIC_LABELS = {
  leadTime:            "Lead Time",
  cycleTime:           "Cycle Time",
  bugRate:             "Bug Rate",
  deploymentFrequency: "Deploy Freq",
  prThroughput:        "PR Throughput",
};

// Map priority strings to badge styles
export const getPriorityStyle = (priority) => {
  switch (priority) {
    case "high":   return "badge badge-red";
    case "medium": return "badge badge-yellow";
    case "low":    return "badge badge-blue";
    default:       return "badge badge-gray";
  }
};
