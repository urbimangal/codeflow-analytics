function Settings() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-white p-6 lg:p-10">

      <h1 className="text-5xl font-bold mb-3">
        Settings
      </h1>

      <p className="text-gray-400 mb-10 text-lg">
        Configure dashboard preferences.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Appearance */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

          <h2 className="text-xl font-semibold mb-5">
            Appearance
          </h2>

          <div className="space-y-4">

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Theme
              </label>

              <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white">
                <option>Dark Mode</option>
                <option>Light Mode</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Accent Color
              </label>

              <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white">
                <option>Indigo</option>
                <option>Emerald</option>
                <option>Sky Blue</option>
              </select>
            </div>

          </div>
        </div>

        {/* Filters */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

          <h2 className="text-xl font-semibold mb-5">
            Analytics Filters
          </h2>

          <div className="space-y-4">

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Sprint Range
              </label>

              <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last Quarter</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Notification Frequency
              </label>

              <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>

          </div>
        </div>

      </div>

      {/* Save Button */}
      <div className="mt-10">
        <button className="bg-indigo-600 hover:bg-indigo-500 transition-colors px-6 py-3 rounded-xl font-medium">
          Save Preferences
        </button>
      </div>

    </div>
  );
}

export default Settings;