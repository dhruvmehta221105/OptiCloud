const testimonials = [
  {
    quote:
      "OptiCloud flagged $1,200/month in idle RDS instances within minutes of uploading our Terraform config. That's savings we simply wouldn't have found manually.",
    name: "Arjun Mehta",
    role: "Senior DevOps Engineer",
    company: "FinEdge Technologies",
    initials: "AM",
    color: "#fb432c",
  },
  {
    quote:
      "The AI-generated diffs are incredibly actionable — it shows exactly what to change in Terraform, not just what's wrong. Our AWS bill dropped 34% in one sprint.",
    name: "Priya Kapoor",
    role: "Platform Engineer",
    company: "Cloudnova SaaS",
    initials: "PK",
    color: "#6366f1",
  },
  {
    quote:
      "We use OptiCloud before every infra release. It caught oversized ECS tasks and unattached EBS volumes we'd been paying for since last quarter.",
    name: "David Chen",
    role: "Infrastructure Lead",
    company: "Stackwise Labs",
    initials: "DC",
    color: "#0ea5e9",
  },
];

export function Testimonials() {
  return (
    <section className="lp-testimonials">
      <div className="lp-testimonials-header">
        <h2>Trusted by infrastructure teams</h2>
        <p>See what engineering teams are saying about OptiCloud.</p>
      </div>
      <div className="lp-testimonials-grid lp-testimonials-3col">
        {testimonials.map((t) => (
          <article className="lp-quote" key={t.name}>
            <div className="lp-quote-stars" aria-hidden="true">
              {"★★★★★"}
            </div>
            <p>{t.quote}</p>
            <div className="lp-quote-author">
              <span
                className="lp-feedback-icon"
                style={{ background: t.color }}
              >
                {t.initials}
              </span>
              <div>
                <strong>{t.name}</strong>
                <span>
                  {t.role} · {t.company}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
