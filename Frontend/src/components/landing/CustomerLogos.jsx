const cloudCompanies = [
  {
    name: "Stripe",
    description: "Payments infrastructure",
    color: "#6772E5",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#6772E5" opacity="0.12"/>
        <text x="8" y="27" fontFamily="Arial" fontWeight="800" fontSize="20" fill="#6772E5">S</text>
      </svg>
    ),
  },
  {
    name: "Vercel",
    description: "Frontend deployment",
    color: "#000",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#000" opacity="0.08"/>
        <polygon points="20,8 36,32 4,32" fill="#000"/>
      </svg>
    ),
  },
  {
    name: "Shopify",
    description: "Commerce platform",
    color: "#96BF48",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#96BF48" opacity="0.12"/>
        <text x="9" y="27" fontFamily="Arial" fontWeight="800" fontSize="20" fill="#96BF48">S</text>
      </svg>
    ),
  },
  {
    name: "Slack",
    description: "Team communication",
    color: "#4A154B",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#4A154B" opacity="0.1"/>
        <rect x="12" y="12" width="7" height="7" rx="2" fill="#E01E5A"/>
        <rect x="21" y="12" width="7" height="7" rx="2" fill="#36C5F0"/>
        <rect x="12" y="21" width="7" height="7" rx="2" fill="#2EB67D"/>
        <rect x="21" y="21" width="7" height="7" rx="2" fill="#ECB22E"/>
      </svg>
    ),
  },
  {
    name: "Notion",
    description: "Workspace & docs",
    color: "#000",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#000" opacity="0.07"/>
        <rect x="10" y="10" width="20" height="4" rx="2" fill="#000" opacity="0.8"/>
        <rect x="10" y="18" width="16" height="3" rx="1.5" fill="#000" opacity="0.5"/>
        <rect x="10" y="25" width="12" height="3" rx="1.5" fill="#000" opacity="0.3"/>
      </svg>
    ),
  },
  {
    name: "Linear",
    description: "Issue tracking",
    color: "#5E6AD2",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#5E6AD2" opacity="0.12"/>
        <circle cx="20" cy="20" r="10" stroke="#5E6AD2" strokeWidth="2.5" fill="none"/>
        <line x1="13" y1="27" x2="27" y2="13" stroke="#5E6AD2" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Figma",
    description: "Design collaboration",
    color: "#F24E1E",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#F24E1E" opacity="0.1"/>
        <circle cx="23" cy="20" r="5" fill="#1ABCFE"/>
        <rect x="12" y="10" width="10" height="10" rx="5" fill="#F24E1E"/>
        <rect x="12" y="20" width="10" height="10" rx="0 0 5 5" fill="#0ACF83"/>
        <rect x="22" y="10" width="0" height="10" rx="5" fill="#FF7262"/>
      </svg>
    ),
  },
  {
    name: "PlanetScale",
    description: "Serverless MySQL",
    color: "#000",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect width="40" height="40" rx="8" fill="#000" opacity="0.08"/>
        <ellipse cx="20" cy="20" rx="12" ry="5" stroke="#000" strokeWidth="2" fill="none"/>
        <line x1="8" y1="20" x2="32" y2="20" stroke="#000" strokeWidth="2"/>
      </svg>
    ),
  },
];

export function CustomerLogos() {
  return (
    <section className="lp-loved" id="integrations">
      <p className="lp-loved-eyebrow">Trusted by teams building on AWS, GCP &amp; Azure</p>
      <h2>Engineering teams that trust OptiCloud</h2>
      <div className="lp-loved-grid lp-loved-grid-company">
        {cloudCompanies.map((company) => (
          <div className="lp-loved-cell lp-loved-cell-company" key={company.name}>
            <div className="lp-loved-icon">{company.icon}</div>
            <div className="lp-loved-info">
              <strong>{company.name}</strong>
              <span>{company.description}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
