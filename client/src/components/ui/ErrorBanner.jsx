// client/src/components/ui/ErrorBanner.jsx
// Shown when the API call fails — gives the user a clear error message.
//
// Props:
//   message (string) — human-friendly error description

const ErrorBanner = ({ message }) => {
  return (
    <div className="mx-6 mt-6 flex items-start gap-3 bg-red-900/20 border border-red-800/40 rounded-xl px-4 py-3">
      <span className="text-lg mt-0.5">⚠️</span>
      <div>
        <p className="text-sm font-semibold text-red-400">Something went wrong</p>
        <p className="text-xs text-red-500/80 mt-0.5">{message}</p>
        <p className="text-xs text-gray-600 mt-1">
          Make sure the backend server is running:{" "}
          <code className="bg-gray-800 px-1 py-0.5 rounded text-gray-400">
            cd server && node index.js
          </code>
        </p>
      </div>
    </div>
  );
};

export default ErrorBanner;
