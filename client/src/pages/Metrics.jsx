import MetricChart from "../components/metrics/MetricChart";

const leadCycleData = [
  { sprint: "S6", leadTime: 3.2, cycleTime: 2.1 },
  { sprint: "S7", leadTime: 3.5, cycleTime: 2.0 },
  { sprint: "S8", leadTime: 3.8, cycleTime: 2.3 },
  { sprint: "S9", leadTime: 3.4, cycleTime: 1.9 },
  { sprint: "S10", leadTime: 4.0, cycleTime: 2.2 },
  { sprint: "S11", leadTime: 4.1, cycleTime: 2.0 },
  { sprint: "S12", leadTime: 4.2, cycleTime: 1.9 },
];

function Metrics() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-6 lg:p-10">

      <h1 className="text-5xl font-bold mb-3">
        Metrics Analysis
      </h1>

      <p className="text-gray-400 mb-10 text-lg">
        Detailed engineering productivity metrics.
      </p>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3">
            Lead Time
          </h2>

          <p className="text-4xl font-bold text-indigo-400">
            4.2d
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3">
            Cycle Time
          </h2>

          <p className="text-4xl font-bold text-emerald-400">
            1.9d
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3">
            Bug Rate
          </h2>

          <p className="text-4xl font-bold text-rose-400">
            12%
          </p>
        </div>

      </div>

      {/* Chart */}
      <div className="mt-10">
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
      </div>

      {/* Summary */}
      <div className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-6">

        <h2 className="text-2xl font-semibold mb-4">
          Metrics Interpretation
        </h2>

        <ul className="space-y-4 text-gray-300">
          <li>
            • Lead time has increased steadily over the last 3 sprints.
          </li>

          <li>
            • Stable cycle time indicates healthy engineering execution.
          </li>

          <li>
            • Rising bug rate suggests increased delivery pressure.
          </li>
        </ul>

      </div>
    </div>
  );
}

export default Metrics;