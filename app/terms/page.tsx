import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms" } };

// DRAFT: have this reviewed before launch.
export default function Page() {
  return (
    <section className="band">
      <div className="wrap legal">
        <div className="crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Terms</span></div>
        <h1>Terms of service</h1>
        <p className="lead" style={{ marginTop: 16 }}>The basic terms for working with Consultancy Mania.</p>
        <h2>Our service</h2>
        <p>We provide study abroad counselling, application support, scholarship guidance and visa file preparation. The scope and price of your package are agreed in writing before work begins.</p>
        <h2>No guarantee of admission, scholarship or visa</h2>
        <p>Admission decisions are made by universities, scholarship decisions by funding bodies, and visa decisions by embassies. We do not and cannot guarantee any of these outcomes. Our refund terms are set out in your written package agreement.</p>
        <h2>Your responsibilities</h2>
        <p>You agree to give us accurate, genuine information and documents. We will not submit any document we believe to be false or altered.</p>
        <h2>Information on this website</h2>
        <p>Admission rules, costs, scholarship terms and visa requirements change often. Information on this website is general guidance and is confirmed during your consultation.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${site.email}`} className="lnk">{site.email}</a>.</p>
      </div>
    </section>
  );
}
