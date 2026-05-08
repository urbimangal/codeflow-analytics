// client/src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";

import Dashboard from "./pages/Dashboard";
import Metrics from "./pages/Metrics";
import Insights from "./pages/Insights";
import Team from "./pages/Team";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      {/* Full app layout */}
      <div className="flex h-screen bg-gray-950 overflow-hidden">
        
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/metrics" element={<Metrics />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/team" element={<Team />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;