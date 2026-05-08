// client/src/components/ui/Badge.jsx
// Reusable pill badge.
//
// Props:
//   variant ("green" | "yellow" | "red" | "blue" | "gray")
//   children — the label text

const variantMap = {
  green:  "badge-green",
  yellow: "badge-yellow",
  red:    "badge-red",
  blue:   "badge-blue",
  gray:   "badge-gray",
};

const Badge = ({ variant = "gray", children }) => {
  return (
    <span className={`badge ${variantMap[variant] ?? "badge-gray"}`}>
      {children}
    </span>
  );
};

export default Badge;
