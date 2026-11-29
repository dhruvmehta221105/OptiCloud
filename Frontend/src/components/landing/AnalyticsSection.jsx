export function AnalyticsSection() {
  const spendPoints = [3120, 2980, 3240, 3410, 3190, 2860, 2648];
  const savingsPoints = [320, 410, 480, 550, 620, 580, 718];

  const stats = [
    { label: "Avg. monthly savings", value: "$2,340", sub: "per team", trend: "+18%" },
    { label: "Resources analyzed", value: "1.2M+", sub: "this month", trend: "+34%" },
    { label: "Findings resolved", value: "94%", sub: "avg. resolution rate", trend: "+6%" },
    { label: "Avg. setup time", value: "< 5 min", sub: "to first insight", trend: null },
  ];

  const breakdown = [
    { service: "EC2", pct: 62, cost: "$1,642" },
    { service: "RDS", pct: 18, cost: "$476" },
    { service: "S3", pct: 11, cost: "$291" },
    { service: "EBS", pct: 9, cost: "$239" },
  ];

  return (
    <section className="lp-analytics" id="analytics">
      <div className="lp-analytics-header">
        <h2>Cost analytics at a glance</h2>
        <p className="lp-analytics-sub">
          Track cloud spend by service and identify optimization opportunities across your infrastructure.
        </p>
      </div>

      {/* Stats row */}
      <div className="lp-stats-row">
        {stats.map((s) => (
          <div className="lp-stat-card" key={s.label}>
            <div className="lp-stat-top">
              <strong>{s.value}</strong>
              {s.trend && <span className="lp-stat-trend">{s.trend}</span>}
            </div>
            <span className="lp-stat-label">{s.label}</span>
            <span className="lp-stat-sub">{s.sub}</span>
          </div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="lp-analytics-grid lp-analytics-desktop">
        <article className="lp-analytics-card">
          <div className="lp-analytics-card-body">
            <div className="lp-analytics-copy">
              <strong>Monthly cloud spend</strong>
              <span>AWS spend trend — last 7 months</span>
            </div>
            <div className="lp-chart-panel">
              <div className="lp-chart-toolbar">
                <span>Spend trend</span>
                <span className="lp-chart-pill">Monthly</span>
              </div>
              <div className="lp-chart-body">
                <div className="lp-chart-y">
                  <span>$4k</span>
                  <span>$3k</span>
                  <span>$2k</span>
                </div>
                <div className="lp-chart-plot">
                  <Sparkline points={spendPoints} max={4000} />
                  <div className="lp-chart-marker">
                    <div className="lp-chart-tip">
                      <strong>$2,648</strong>
                      <small>Monthly spend</small>
                    </div>
                    <div className="lp-chart-dot-outer" />
                    <div className="lp-chart-dot-inner" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="lp-analytics-card">
          <div className="lp-analytics-card-body">
            <div className="lp-analytics-copy">
              <strong>Potential savings identified</strong>
              <span>Optimization opportunities over time</span>
            </div>
            <div className="lp-chart-panel">
              <div className="lp-chart-toolbar">
                <span>Estimated savings</span>
                <span className="lp-chart-pill">Monthly</span>
              </div>
              <div className="lp-chart-body">
                <div className="lp-chart-y">
                  <span>$800</span>
                  <span>$400</span>
                  <span>$0</span>
                </div>
                <div className="lp-chart-plot">
                  <Sparkline points={savingsPoints} max={800} fill="#fb432c" />
                  <div className="lp-chart-marker">
                    <div className="lp-chart-tip">
                      <strong>$718</strong>
                      <small>/ month, est.</small>
                    </div>
                    <div className="lp-chart-dot-outer" />
                    <div className="lp-chart-dot-inner" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Breakdown bar chart */}
      <div className="lp-breakdown-panel">
        <div className="lp-breakdown-header">
          <strong>Spend breakdown by service</strong>
          <span className="lp-chart-pill">This month · $2,648 total</span>
        </div>
        <div className="lp-breakdown-bars">
          {breakdown.map((row) => (
            <div className="lp-breakdown-row" key={row.service}>
              <span className="lp-breakdown-label">{row.service}</span>
              <div className="lp-breakdown-track">
                <div
                  className="lp-breakdown-fill"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="lp-breakdown-pct">{row.pct}%</span>
              <span className="lp-breakdown-cost">{row.cost}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sparkline({ points, max, fill }) {
  const width = 260;
  const height = 110;
  const padding = 12;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding * 2;
  const step = plotWidth / (points.length - 1);
  const maxVal = Math.max(...points);

  const line = points
    .map((p, i) => {
      const x = padding + i * step;
      const y = height - padding - (p / maxVal) * plotHeight;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const lastY = height - padding - (points[points.length - 1] / maxVal) * plotHeight;
  const lastX = padding + (points.length - 1) * step;

  return (
    <svg width={width} height={height} fill="none" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={`grad-fill-${fill || "default"}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={fill || "#fb432c"} stopOpacity={0.35} offset="0%" />
          <stop stopColor={fill || "#fb432c"} stopOpacity={0.05} offset="100%" />
        </linearGradient>
      </defs>
      <path
        d={line}
        stroke={fill || "#fb432c"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={`${line} L${lastX.toFixed(1)},${height - padding} L${padding},${height - padding} Z`}
        fill={`url(#grad-fill-${fill || "default"})`}
      />
      <circle cx={lastX} cy={lastY} r={4} fill={fill || "#fb432c"} />
    </svg>
  );
}
