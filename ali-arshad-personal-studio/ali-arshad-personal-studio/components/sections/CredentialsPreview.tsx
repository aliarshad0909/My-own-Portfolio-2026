import Link from "next/link";
import { CredentialGallery } from "@/components/credentials/CredentialGallery";
import { ArrowLink } from "@/components/ui/Button";
import { visibleCredentials } from "@/lib/credentials";

/** Compact trust, solo-first delivery & credentials strip shared cleanly on the homepage. */
export function CredentialsPreview() {
  const credentials = visibleCredentials();
  if (credentials.length === 0) return null;

  return (
    <section className="section section--tight" aria-labelledby="home-creds-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow eyebrow--plain">How the studio works · Verified credentials</p>
            <h2 className="section-title section-title--sm" id="home-creds-title">
              Direct independent execution, backed by verified training
            </h2>
            <p className="section-sub">
              One accountable builder across core scopes — coordinating vetted independent specialists transparently via the{" "}
              <Link href="/studio-network" prefetch={false} className="text-link">
                Studio Network
              </Link>{" "}
              only when a project calls for extra depth.
            </p>
          </div>
          <ArrowLink href="/about">About &amp; experience</ArrowLink>
        </div>
        <CredentialGallery compact limit={2} />
      </div>
    </section>
  );
}
