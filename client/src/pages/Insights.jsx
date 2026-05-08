function Insights() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-6 lg:p-10">

      <h1 className="text-5xl font-bold mb-3">
        AI Insights
      </h1>

      <p className="text-gray-400 mb-10 text-lg">
        Engineering productivity interpretation generated from sprint metrics.
      </p>

      {/* Sprint Summary */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Sprint Summary
        </h2>

        <p className="text-gray-300 leading-relaxed">
          Sprint 12 showed strong deployment activity and stable cycle time,
          but production bug rate increased significantly.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Bottlenecks */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Bottlenecks Detected
          </h2>

          <ul className="space-y-4 text-gray-300">
            <li>
              • Increased PR review delays
            </li>

            <li>
              • Rising production bug rate
            </li>

            <li>
              • High deployment pressure
            </li>
          </ul>
        </div>

        {/* Recommendations */}
        <div className="bg-[#111827] border border-indigo-500/30 rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Recommended Actions
          </h2>

          <ul className="space-y-4 text-gray-300">
            <li>
              • Introduce automated testing
            </li>

            <li>
              • Reduce PR size
            </li>

            <li>
              • Improve QA coverage
            </li>
          </ul>
        </div>

      </div>

      {/* Risk Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-2">
            Delivery Risk
          </h3>

          <p className="text-3xl font-bold text-emerald-400">
            Low
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-2">
            Quality Risk
          </h3>

          <p className="text-3xl font-bold text-yellow-400">
            Medium
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-2">
            Team Velocity
          </h3>

          <p className="text-3xl font-bold text-indigo-400">
            Strong
          </p>
        </div>

      </div>
    </div>
  );
}

export default Insights;