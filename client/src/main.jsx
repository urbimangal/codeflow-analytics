// client/src/main.jsx
// This is the very first file React runs.
// It mounts the <App /> component into the <div id="root"> in index.html.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Global styles + Tailwind

ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode helps catch bugs during development (double-invokes renders).
  // It does NOT affect production builds.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
