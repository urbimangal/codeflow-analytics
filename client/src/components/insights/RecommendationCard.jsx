// client/src/components/insights/RecommendationCard.jsx
// Displays a prioritised list of actionable recommendations.
//
// Props:
//   recommendations (array<{ priority, action, impact }>)

import { getPriorityStyle } from "../../utils/formatters";

const RecommendationCard = ({ recommendations = [] }) => {
  return (
    <div className="card border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-base">
          ✅
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Recommendations</h3>
          <p className="text-2xs text-gray-500">Actionable improvements</p>
        </div>
      </div>

      {/* Recommendation list */}
      <ul className="space-y-3">
        {recommendations.map((rec, idx) => (
          <li key={idx} className="flex items-start gap-3">
            {/* Priority badge */}
            <span className={`${getPriorityStyle(rec.priority)} mt-0.5 flex-shrink-0 capitalize`}>
              {rec.priority}
            </span>

            {/* Text block */}
            <div>
              <p className="text-xs text-gray-300 font-medium leading-snug">{rec.action}</p>
              <p className="text-2xs text-gray-600 mt-0.5">{rec.impact}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendationCard;
