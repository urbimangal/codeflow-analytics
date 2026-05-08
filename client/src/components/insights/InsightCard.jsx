// client/src/components/insights/InsightCard.jsx
// Displays the AI-generated summary and bottleneck list.
//
// Props:
//   summary      (string)        — paragraph describing what the metrics mean
//   bottlenecks  (array<string>) — bullet list of detected issues

const InsightCard = ({ summary, bottlenecks = [] }) => {
  return (
    <div className="card border border-indigo-500/20 hover:border-indigo-500/40 transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-base">
          🤖
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">AI Insights</h3>
          <p className="text-2xs text-gray-500">Powered by CodeFlow AI</p>
        </div>
      </div>

      {/* Summary paragraph */}
      <p className="text-sm text-gray-400 leading-relaxed mb-4">{summary}</p>

      {/* Bottlenecks */}
      {bottlenecks.length > 0 && (
        <div>
          <p className="text-2xs text-gray-600 uppercase tracking-widest font-medium mb-2">
            Detected Bottlenecks
          </p>
          <ul className="space-y-2">
            {bottlenecks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                {/* Warning icon dot */}
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default InsightCard;
