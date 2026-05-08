// client/src/components/layout/Sidebar.jsx

import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", icon: "📊", path: "/" },
  { label: "Metrics", icon: "📈", path: "/metrics" },
  { label: "AI Insights", icon: "🤖", path: "/insights" },
  { label: "Team", icon: "👥", path: "/team" },
  { label: "Settings", icon: "⚙️", path: "/settings" },
];

const Sidebar = () => {
  return (
    <aside className="w-56 min-w-[14rem] h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
      
      {/* ── Logo ── */}
      <div className="px-5 py-5 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-xl">⚡</span>

          <div>
            <p className="text-sm font-semibold text-white leading-none">
              CodeFlow
            </p>

            <p className="text-2xs text-gray-500 mt-0.5">
              Analytics v1.0
            </p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 py-4 space-y-1">

        <p className="text-2xs text-gray-600 uppercase tracking-widest px-2 mb-3 font-medium">
          Main
        </p>

        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
                  : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
              }`
            }
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div className="px-5 py-4 border-t border-gray-800">
        <div className="flex items-center gap-2">

          <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
            D
          </div>

          <div>
            <p className="text-xs text-gray-300 font-medium">
              Dev Team
            </p>

            <p className="text-2xs text-gray-600">
              Engineering
            </p>
          </div>

        </div>
      </div>

    </aside>
  );
};

export default Sidebar;