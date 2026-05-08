// client/src/hooks/useMetrics.js
// Custom React hook that fetches all metrics from the Express backend.
//
// Why a custom hook?
//   - Keeps data-fetching logic separate from UI components.
//   - Any component that needs metrics just calls useMetrics() — one line.
//   - Easy to swap the real API in later without touching UI code.

import { useState, useEffect } from "react";
import axios from "axios";

const useMetrics = () => {
  // State: the actual data returned from the API
  const [metrics, setMetrics] = useState(null);

  // State: true while the fetch is in progress (show a loading spinner)
  const [loading, setLoading] = useState(true);

  // State: any error message if the fetch fails
  const [error, setError] = useState(null);

  useEffect(() => {
    // This function runs once when the component that uses this hook mounts.
    const fetchMetrics = async () => {
      try {
        setLoading(true);
        // Call the Express backend — the Vite proxy forwards /api/* to :5000
        const response = await axios.get("/api/metrics");
        setMetrics(response.data.data); // unwrap { success, data }
      } catch (err) {
        setError("Failed to load metrics. Is the server running?");
        console.error("useMetrics error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []); // Empty array = run once on mount, no re-runs

  // Return all three pieces of state so the component can handle each case
  return { metrics, loading, error };
};

export default useMetrics;
