// client/src/components/layout/Navbar.jsx
// Top bar that sits above the dashboard content.
// Shows the page title, sprint badge, and live indicator.

const Navbar = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-10 bg-gray-950/80 backdrop-blur border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left — title + subtitle */}
        <div>
          <h1 className="text-base font-semibold text-white">Developer Dashboard</h1>
          <p className="text-xs text-gray-500 mt-0.5">Last 30 days · Engineering Team · {today}</p>
        </div>

        {/* Right — status badges */}
        <div className="flex items-center gap-2">
          {/* Live indicator */}
          <span className="badge badge-green">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>

          {/* Current sprint */}
          <span className="badge badge-blue">Sprint 12</span>

          {/* DORA rating */}
          <span className="badge badge-yellow">Elite Performer</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
