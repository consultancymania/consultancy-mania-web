import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

// DRAFT: have this reviewed before launch.
export default function Page() {
  return (
    <section className="band">
      <div className="wrap legal">
        <div className="crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Privacy</span></div>
        <h1>Privacy policy</h1>
        <p className="lead" style={{ marginTop: 16 }}>How Consultancy Mania collects and uses your information.</p>
        <h2>What we collect</h2>
        <p>When you send your profile, we collect the details you enter: your name, WhatsApp number, email, city and academic information such as your degree, grades, English test and preferred intake.</p>
        <h2>How we use it</h2>
        <p>We use your details only to evaluate your profile, contact you about your study plans and provide the services you ask for. We do not sell your information.</p>
        <h2>Who we share it with</h2>
        <p>With your consent, we share the documents needed for your applications with universities, application portals (such as uni-assist), and service providers involved in your visa process, such as blocked account and insurance providers.</p>
        <h2>How long we keep it</h2>
        <p>We keep your information for as long as needed to provide our services, and delete it on request unless the law requires us to keep it.</p>
        <h2>Your choices</h2>
        <p>You can ask us to see, correct or delete your information at any time by emailing <a href={`mailto:${site.email}`} className="lnk">{site.email}</a>.</p>
        <p style={{ fontSize: 14, marginTop: 32 }}>Last updated: {new Date().getFullYear()}</p>
      </div>
    </section>
  );
}
