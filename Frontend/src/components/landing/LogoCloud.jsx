const logos = [
  { alt: "AWS", icon: "☁" },
  { alt: "HashiCorp", icon: "⬡" },
  { alt: "Datadog", icon: "🐕" },
  { alt: "Terraform", icon: "⬢" },
  { alt: "Docker", icon: "🐳" },
  { alt: "Kubernetes", icon: "⚙" },
  { alt: "GCP", icon: "🌐" },
];

const SvgLogo = ({ label, children }) => (
  <svg viewBox="0 0 120 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label={label} style={{ width: "auto", height: 32 }}>
    {children}
  </svg>
);

function AwsLogo() {
  return (
    <SvgLogo label="Amazon Web Services">
      <text x="2" y="26" fontFamily="'Amazon Ember','Arial',sans-serif" fontWeight="700" fontSize="18" fill="#232F3E">aws</text>
      <rect x="42" y="8" width="68" height="20" rx="4" fill="#FF9900" opacity="0.15" />
      <text x="45" y="23" fontFamily="Arial,sans-serif" fontWeight="600" fontSize="12" fill="#FF9900">Amazon</text>
    </SvgLogo>
  );
}

function HashiCorpLogo() {
  return (
    <SvgLogo label="HashiCorp">
      <polygon points="8,4 20,11 20,25 8,32 8,4" fill="#000" />
      <polygon points="22,11 34,4 34,32 22,25 22,11" fill="#000" opacity="0.5" />
      <text x="38" y="24" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="15" fill="#1C1C1C">HashiCorp</text>
    </SvgLogo>
  );
}

function TerraformLogo() {
  return (
    <SvgLogo label="Terraform">
      <polygon points="6,6 18,13 18,27 6,20 6,6" fill="#7B42BC" />
      <polygon points="20,13 32,6 32,20 20,27 20,13" fill="#7B42BC" opacity="0.6" />
      <text x="36" y="24" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="15" fill="#1C1C1C">Terraform</text>
    </SvgLogo>
  );
}

function DockerLogo() {
  return (
    <SvgLogo label="Docker">
      <rect x="4" y="12" width="8" height="6" rx="1" fill="#2496ED" />
      <rect x="14" y="12" width="8" height="6" rx="1" fill="#2496ED" />
      <rect x="24" y="12" width="8" height="6" rx="1" fill="#2496ED" />
      <rect x="4" y="6" width="8" height="6" rx="1" fill="#2496ED" opacity="0.6" />
      <rect x="14" y="6" width="8" height="6" rx="1" fill="#2496ED" opacity="0.8" />
      <text x="36" y="24" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="15" fill="#1C1C1C">Docker</text>
    </SvgLogo>
  );
}

function DatadogLogo() {
  return (
    <SvgLogo label="Datadog">
      <circle cx="18" cy="18" r="12" fill="#774AA4" opacity="0.15" />
      <text x="6" y="23" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="12" fill="#774AA4">🐕</text>
      <text x="26" y="24" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="15" fill="#1C1C1C">Datadog</text>
    </SvgLogo>
  );
}

function GcpLogo() {
  return (
    <SvgLogo label="Google Cloud">
      <circle cx="10" cy="18" r="8" fill="#4285F4" opacity="0.2" />
      <circle cx="10" cy="18" r="5" fill="#4285F4" />
      <text x="22" y="24" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="13" fill="#1C1C1C">Google Cloud</text>
    </SvgLogo>
  );
}

function AzureLogo() {
  return (
    <SvgLogo label="Microsoft Azure">
      <polygon points="8,28 20,4 32,28" fill="#0078D4" opacity="0.2" />
      <polygon points="12,28 24,8 36,28" fill="#0078D4" />
      <text x="40" y="24" fontFamily="Arial,sans-serif" fontWeight="700" fontSize="13" fill="#1C1C1C">Azure</text>
    </SvgLogo>
  );
}

const logoComponents = [
  { component: AwsLogo, alt: "Amazon Web Services" },
  { component: HashiCorpLogo, alt: "HashiCorp" },
  { component: TerraformLogo, alt: "Terraform" },
  { component: DockerLogo, alt: "Docker" },
  { component: DatadogLogo, alt: "Datadog" },
  { component: GcpLogo, alt: "Google Cloud" },
  { component: AzureLogo, alt: "Microsoft Azure" },
];

export function LogoCloud() {
  return (
    <section className="lp-logo-cloud" aria-label="Integrations">
      <p className="lp-logo-eyebrow">Works with your existing cloud stack</p>
      <div className="lp-logo-row">
        {logoComponents.map(({ component: Logo, alt }) => (
          <div className="lp-logo-item" key={alt}>
            <Logo />
          </div>
        ))}
      </div>
    </section>
  );
}
