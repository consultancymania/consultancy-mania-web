import Link from "next/link";
import { site } from "@/lib/site";

/** Closing call-to-action band plus the site footer, shared by every page. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <div className="cmo">
      <section className="cmo-cta">
        <h2>
          Your university is out there. <b>Let&apos;s find it together.</b>
        </h2>
        <p>Your first consultation is free. Bring your transcripts and questions, and leave with a clear plan.</p>
        <div className="cmo-btns">
          <Link href="/contact#form" className="cmo-red">
            Book free consultation
          </Link>
          <a href={site.whatsappUrl} className="cmo-grn" target="_blank" rel="noopener">
            WhatsApp us
          </a>
        </div>
      </section>
      <footer className="cmo-ft">
        <div className="cmo-str">
          <i style={{ background: "#fff" }} />
          <i style={{ background: "#DC2625" }} />
          <i style={{ background: "#94A3B8" }} />
        </div>
        <div className="cmo-g">
          <div>
            <Link href="/" className="cmo-fl" aria-label="Consultancy Mania home">
              <span className="cmo-tile">
                <img src="/img/mark.png" alt="Consultancy Mania logo" width={41} height={36} />
              </span>
              <span className="cmo-wm">
                <b>CONSULTANCY</b>
                <span>
                  <i />
                  <em>MANIA</em>
                  <i />
                </span>
              </span>
            </Link>
            <div className="cmo-txt">
              Study abroad consultancy for Pakistani students.
              <br />
              Based in {site.city}, working online across Pakistan.
              <br />
              <a href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}>{site.phoneDisplay}</a> ·{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
          <div>
            <b>Study</b>
            <Link href="/study-in-germany">Study in Germany</Link>
            <Link href="/scholarships">Scholarships</Link>
            <Link href="/#how">How it works</Link>
          </div>
          <div>
            <b>Company</b>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact#form">Free evaluation</Link>
          </div>
          <div>
            <b>Follow us</b>
            <a href={site.instagramUrl} target="_blank" rel="noopener">Instagram</a>
            <a href={site.facebookUrl} target="_blank" rel="noopener">Facebook</a>
            <a href={site.tiktokUrl} target="_blank" rel="noopener">TikTok</a>
            <a href={site.youtubeUrl} target="_blank" rel="noopener">YouTube</a>
          </div>
        </div>
        <div className="cmo-copy">
          <span>© {year} Consultancy Mania</span>
          <span>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
