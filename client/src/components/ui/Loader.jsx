// client/src/components/ui/Loader.jsx
// Simple full-page loading spinner shown while the API call is in flight.

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      {/* Spinning ring */}
      <div className="w-10 h-10 border-4 border-gray-700 border-t-indigo-500 rounded-full animate-spin" />
      <p className="text-sm text-gray-500">Loading metrics…</p>
    </div>
  );
};

export default Loader;
