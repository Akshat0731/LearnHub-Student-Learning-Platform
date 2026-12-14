// a small line chart drawn with SVG: enrollments in each of the last weeks
export default function EnrollmentChart({ weekly }) {
  const W = 600, H = 220, PAD = 30;
  const max = Math.max(1, ...weekly.map((w) => w.count));
  const points = weekly.map((w, i) => ({
    x: PAD + (i * (W - 2 * PAD)) / Math.max(1, weekly.length - 1),
    y: H - PAD - (w.count / max) * (H - 2 * PAD),
    count: w.count,
    label: new Date(w.weekStart).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
  }));
  const line = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Weekly enrollments">
      <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="#ddd" />
      <polygon points={`${PAD},${H - PAD} ${line} ${W - PAD},${H - PAD}`} fill="rgba(255,140,0,0.2)" />
      <polyline points={line} fill="none" stroke="#ff6600" strokeWidth="3" />
      {points.map((p) => (
        <g key={p.label} fontSize="12" textAnchor="middle" fill="#555">
          <circle cx={p.x} cy={p.y} r="4" fill="#ff6600" />
          <text x={p.x} y={p.y - 10}>{p.count}</text>
          <text x={p.x} y={H - 8}>{p.label}</text>
        </g>
      ))}
    </svg>
  );
}
