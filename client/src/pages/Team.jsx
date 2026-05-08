function Team() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-6 lg:p-10">

      <h1 className="text-5xl font-bold mb-3">
        Team Overview
      </h1>

      <p className="text-gray-400 mb-10 text-lg">
        Team productivity and collaboration insights.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3">
            Total Developers
          </h2>

          <p className="text-4xl font-bold text-indigo-400">
            14
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3">
            Avg PR Throughput
          </h2>

          <p className="text-4xl font-bold text-emerald-400">
            18
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3">
            Deployments
          </h2>

          <p className="text-4xl font-bold text-sky-400">
            31
          </p>
        </div>

      </div>

      {/* Contributors */}
      <div className="mt-10 bg-[#111827] border border-gray-800 rounded-2xl p-6">

        <h2 className="text-2xl font-semibold mb-6">
          Top Contributors
        </h2>

        <div className="space-y-5">

          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div>
              <p className="font-medium">
                Alex Johnson
              </p>

              <p className="text-sm text-gray-500">
                Frontend Engineer
              </p>
            </div>

            <p className="text-indigo-400 font-semibold">
              24 PRs
            </p>
          </div>

          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div>
              <p className="font-medium">
                Sarah Kim
              </p>

              <p className="text-sm text-gray-500">
                Backend Engineer
              </p>
            </div>

            <p className="text-emerald-400 font-semibold">
              19 PRs
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">
                Michael Lee
              </p>

              <p className="text-sm text-gray-500">
                DevOps Engineer
              </p>
            </div>

            <p className="text-sky-400 font-semibold">
              15 Deployments
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Team;