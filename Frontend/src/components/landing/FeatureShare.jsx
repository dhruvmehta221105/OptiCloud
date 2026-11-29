import iconCheck from "../../assets/landing/icon-check.svg";
import iconPlay from "../../assets/landing/icon-play.svg";

const tfCode = `resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t3.2xlarge"  # ⚠ Over-provisioned
  
  root_block_device {
    volume_size = 500  # ⚠ 480 GB unused
    volume_type = "gp2"
  }
}

# OptiCloud detected: Switch to t3.medium
# Potential saving: $187/mo · 73% reduction`;

export function FeatureShare() {
  return (
    <section className="lp-feature" id="product">
      <div className="lp-feature-grid">
        <div className="lp-feature-copy">
          <span className="lp-badge">Analyze</span>
          <h2>Scan your infrastructure for cost waste.</h2>
          <p>
            OptiCloud reviews your Terraform and Docker configurations to surface unused resources, oversized instances, and configuration inefficiencies before they hit your bill.
          </p>
          <div className="lp-check-row">
            <span className="lp-check">
              <span className="lp-check-icon">
                <img src={iconCheck} alt="" width={13} height={13} />
              </span>
              Terraform HCL analysis
            </span>
            <span className="lp-check">
              <span className="lp-check-icon">
                <img src={iconCheck} alt="" width={13} height={13} />
              </span>
              Dockerfile optimization
            </span>
            <span className="lp-check">
              <span className="lp-check-icon">
                <img src={iconCheck} alt="" width={13} height={13} />
              </span>
              Read-only by design
            </span>
            <span className="lp-check">
              <span className="lp-check-icon">
                <img src={iconCheck} alt="" width={13} height={13} />
              </span>
              AI-powered diffs
            </span>
          </div>
          <a className="lp-see-works" href="#preview">
            <span className="lp-play">
              <img src={iconPlay} alt="" width={24} height={24} />
            </span>
            View the dashboard
          </a>
        </div>

        <div className="lp-feature-media">
          <div className="lp-code-window">
            <div className="lp-code-bar">
              <span className="lp-dots" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span className="lp-code-filename">main.tf — OptiCloud Analysis</span>
            </div>
            <pre className="lp-code-body lp-code-tf">{tfCode}</pre>
            <div className="lp-code-finding-banner">
              <span className="lp-finding-pill lp-finding-high">HIGH</span>
              <span>Over-provisioned EC2 · Save <strong>$187/mo</strong></span>
              <button type="button" className="lp-finding-action">View fix →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
