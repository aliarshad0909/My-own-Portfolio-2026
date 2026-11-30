import { Icon } from "@/components/ui/Icon";
import { SignatureMark3D } from "@/components/ui/SignatureMark3D";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { FREELANCE } from "@/lib/site";

/**
 * Homepage close with a direct inquiry and one alternate way to hire Ali.
 */
export function FreelanceConnect() {
  return (
    <section className="cta-band cta-band--home" id="contact-section" aria-labelledby="freelance-connect-title">
      <div className="cta-band__texture" aria-hidden="true" />
      <div className="container cta-band__container">
        <div className="cta-band__grid cta-band__grid--signature">
          <div className="cta-band__copy reveal">
            <p className="eyebrow cta-band__eyebrow">Have a project in mind?</p>
            <h2 className="cta-band__title" id="freelance-connect-title">
              Tell me what you’re trying to get done.
            </h2>
            <p className="cta-band__text">
              I’ll reply directly with a fit check, a realistic scope, and a useful next step.
            </p>

            <div className="cta-band__actions">
              <TrackedLink
                href="/contact"
                event="cta_click"
                props={{ placement: "connect-band", label: "Discuss Your Project" }}
                className="btn btn--primary btn--md"
              >
                <Icon name="send" size={17} />
                <span>Talk with Ali</span>
              </TrackedLink>

              <TrackedLink
                href={FREELANCE.upwork.url}
                external
                event="cta_click"
                props={{ placement: "connect-band", label: "Upwork" }}
                className="btn btn--secondary btn--md"
                ariaLabel="Hire Me on Upwork (opens in a new tab)"
              >
                <span>Hire me on Upwork</span>
                <Icon name="arrow-up-right" size={16} className="btn__icon" />
              </TrackedLink>
            </div>
          </div>

          <div className="cta-band__visual">
            <SignatureMark3D variant="cta" />
          </div>
        </div>
      </div>
    </section>
  );
}
