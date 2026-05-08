// client/src/components/metrics/MetricChart.jsx
// Reusable chart component that supports two chart types:
//   "bar"  — for Lead Time vs Cycle Time comparison
//   "line" — for Bug Rate trend over time
//
// Props:
//   type     ("bar" | "line")
//   title    (string)
//   data     (array of objects) — formatted for Recharts
//   dataKeys (array of { key, color, label })
//   yUnit    (string) — appended to Y axis ticks, e.g. "d" or "%"

import {
  ResponsiveContainer,
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";

// Custom tooltip so it matches the dark theme
const CustomTooltip = ({ active, payload, label, yUnit }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-gray-400 mb-1 font-medium">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }} className="font-semibold">
          {entry.name}: {entry.value}{yUnit}
        </p>
      ))}
    </div>
  );
};

const MetricChart = ({ type = "bar", title, data = [], dataKeys = [], yUnit = "" }) => {
  const commonAxisProps = {
    tick: { fill: "#6b7280", fontSize: 11 },
    axisLine: { stroke: "#374151" },
    tickLine: false,
  };

  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-gray-200 mb-4">{title}</h3>

      {/* ResponsiveContainer makes the chart fill its parent width automatically */}
      <ResponsiveContainer width="100%" height={200}>
        {type === "bar" ? (
          <BarChart data={data} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="sprint" {...commonAxisProps} />
            <YAxis {...commonAxisProps} tickFormatter={(v) => `${v}${yUnit}`} />
            <Tooltip content={<CustomTooltip yUnit={yUnit} />} />
            <Legend
              wrapperStyle={{ fontSize: 11, color: "#9ca3af", paddingTop: 8 }}
            />
            {dataKeys.map(({ key, color, label }) => (
              <Bar key={key} dataKey={key} name={label} fill={color} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        ) : (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="sprint" {...commonAxisProps} />
            <YAxis {...commonAxisProps} tickFormatter={(v) => `${v}${yUnit}`} />
            <Tooltip content={<CustomTooltip yUnit={yUnit} />} />
            <Legend
              wrapperStyle={{ fontSize: 11, color: "#9ca3af", paddingTop: 8 }}
            />
            {dataKeys.map(({ key, color, label }) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={label}
                stroke={color}
                strokeWidth={2}
                dot={{ r: 3, fill: color }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default MetricChart;
