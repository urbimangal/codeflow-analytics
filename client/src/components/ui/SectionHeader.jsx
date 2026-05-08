// client/src/components/ui/SectionHeader.jsx
// Small section heading used between dashboard sections.
//
// Props:
//   title    (string) — main heading
//   subtitle (string) — optional muted line below

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-4">
    <h2 className="text-sm font-semibold text-gray-200">{title}</h2>
    {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
  </div>
);

export default SectionHeader;
