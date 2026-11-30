import Link from "next/link";
import { ArrowLink } from "@/components/ui/Button";
import { visibleCredentials } from "@/lib/credentials";

/** Compact solo-studio & verified credentials bar linking to About and Experience. */
export function CredentialsPreview() {
  const credentials = visibleCredentials();

  return (
    <section className="section section--tight" aria-labelledby="home-creds-title">
      <div className="container">
        <div className="panel panel--lg cred-strip">
          <div>
            <p className="eyebrow eyebrow--plain">Independent studio · Verified credentials</p>
            <h2 className="section-title section-title--sm" id="home-creds-title">
              Direct work with Ali Arshad
            </h2>
            <p className="section-sub">
              One accountable contact across core scopes, bringing in vetted specialists via the{" "}
              <Link href="/studio-network" prefetch={false} className="text-link">
                Studio Network
              </Link>{" "}
              only when agreed upfront.
            </p>
          </div>
          {credentials.length > 0 ? (
            <ul className="cred-strip__list">
              {credentials.map((c) => (
                <li key={c.id}>
                  <span className="cred-strip__mark" aria-hidden="true">
                    {c.mark}
                  </span>
                  <span className="cred-strip__text">
                    <strong>{c.title}</strong>
                    <small>{c.issuer}</small>
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <ArrowLink href="/about">About &amp; experience</ArrowLink>
        </div>
      </div>
    </section>
  );
}
