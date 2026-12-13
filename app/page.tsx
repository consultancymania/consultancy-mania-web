import type { Metadata } from "next";
import Link from "next/link";
import HomeTools from "@/components/HomeTools";
import LeadForm from "@/components/LeadForm";
import { site } from "@/lib/site";
import {
  faqs,
  heroStats,
  howSteps,
  problems,
  route,
  scholarships,
  stats,
  universities,
  worries,
} from "@/content/home";
import "./home.css";

export const metadata: Metadata = {
  title: { absolute: "Consultancy Mania · Admission, visa & scholarships for Pakistani students" },
  description:
    "We shortlist your universities, prepare your documents, file your visa and coach you for the interview. Fully online for students across Pakistan. Free profile evaluation.",
  alternates: { canonical: "/" },
};

/**
 * Placeholder claims from the design (student numbers, visa rate, student videos).
 * Keep this `false` until you have real, verifiable figures and stories.
 */
const SHOW_PLACEHOLDER_CLAIMS = false;

const Flag = ({ code }: { code: string }) =>
  code === "de" ? (
    <span className="flag">
      <i style={{ background: "#000" }} />
      <i style={{ background: "#DD0000" }} />
      <i style={{ background: "#FFCE00" }} />
    </span>
  ) : code === "eu" ? (
    <span className="flag f-eu">
      <i />
    </span>
  ) : (
    <span className="flag f-id">
      <i style={{ background: "#CE1126" }} />
      <i style={{ background: "#fff" }} />
    </span>
  );

const Tick = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2.5 6.2 5 8.6l4.5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hhero">
        <div className="wrap hhero-g">
          <div>
            <div className="eyebrow eline">Study abroad consultancy · {site.city}</div>
            <h1 style={{ marginTop: 18 }}>
              Admission, visa &amp; scholarship. <b className="r">One team.</b>
            </h1>
            <p className="lead" style={{ marginTop: 22 }}>
              We shortlist your universities, prepare your documents, file your visa and coach you for the interview.
              We work fully online, so you can start from any city in Pakistan.
            </p>
            <div className="btns" style={{ marginTop: 30 }}>
              <Link href="#form" className="btn btn-red">
                Get free profile evaluation →
              </Link>
              <a href={site.whatsappUrl} className="btn btn-out" target="_blank" rel="noopener">
                <span className="dot" />
                Talk on WhatsApp
              </a>
            </div>
            <div className="dest">
              <span>Destinations:</span>
              <Link href="/study-in-germany" className="chip">
                <Flag code="de" />
                Germany
              </Link>
              <Link href="/scholarships" className="chip">
                <Flag code="eu" />
                Europe
              </Link>
              <Link href="/scholarships" className="chip">
                <Flag code="id" />
                Indonesia
              </Link>
            </div>
            <div className="hstats">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hvis">
            <img src="/img/hero-students.jpg" alt="Students walking together on campus" width={1400} height={786} />
            <div className="routecard">
              <div className="rc-top">
                <b>Your route to Germany</b>
                <small>Winter intake</small>
              </div>
              <ol>
                <li className="done">
                  <i>
                    <Tick />
                  </i>
                  University shortlist
                </li>
                <li className="done">
                  <i>
                    <Tick />
                  </i>
                  Applications &amp; uni-assist
                </li>
                <li className="now">
                  <i>3</i>Blocked account &amp; visa file<em>NOW</em>
                </li>
                <li>
                  <i>4</i>Fly to Germany
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning + universities */}
      <section className="band">
        <div className="wrap">
          <div className="sec-head" style={{ alignItems: "center" }}>
            <div>
              <div className="eyebrow">For Germany-bound students</div>
              <h2 style={{ marginTop: 14 }}>
                The consultancy for students who want a German degree <b>without the guesswork.</b>
              </h2>
            </div>
            {SHOW_PLACEHOLDER_CLAIMS ? (
              <div className="bigstats" data-rv="">
                {stats.map((s) => (
                  <div key={s.label}>
                    <i style={{ background: s.color }} />
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="lead">
                One advisor plans your whole route: the right programs, a strong application, a complete visa file and
                your first week in Germany. Fixed price, agreed upfront.
              </p>
            )}
          </div>
          <p className="unis-cap">Germany’s leading public universities accept international students</p>
          <div className="unis">
            {universities.map((u) => (
              <div key={u}>
                <span className="uni-name">{u}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="band tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">Why students come to us</div>
              <h2 style={{ marginTop: 14 }}>
                Applying alone is hard. <b>We make it simple.</b>
              </h2>
            </div>
            <div>
              <p className="lead">Most students lose an intake to the same three problems. Here is how we take each one off your plate.</p>
              <Link href="#form" className="btn btn-red" style={{ marginTop: 18 }}>
                Get your free roadmap →
              </Link>
            </div>
          </div>
          <div className="grid3" data-rv="">
            {problems.map((p) => (
              <article key={p.n} className="prob">
                <div className="prob-img">
                  <img src={p.img} alt="" loading="lazy" />
                  <span className="prob-n">{p.n}</span>
                  <span className="prob-tag">{p.tag.toUpperCase()}</span>
                  <div className="prob-x">
                    <small>✕ The problem</small>
                    <b>{p.problem}</b>
                  </div>
                </div>
                <div className="prob-b">
                  <small>✓ Our fix</small>
                  <h3>{p.fix}</h3>
                  <p>{p.body}</p>
                  <Link href="#form" className="lnk">
                    Get help with this →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="band" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">What we do</div>
              <h2 style={{ marginTop: 14 }}>
                Turn your application <b>into an arrival.</b>
              </h2>
              <p className="lead" style={{ marginTop: 14 }}>
                From your first shortlist to your first week abroad: one advisor, one fixed-price package.
              </p>
            </div>
            <div style={{ justifySelf: "end" }} className="sh-cta">
              <Link href="/contact#form" className="btn btn-red">
                Book free consultation →
              </Link>
            </div>
          </div>
          <div className="bento">
            <div className="card b-adm">
              <div className="b-adm-t">
                <div className="eyebrow">01 · Admissions</div>
                <h3>Get into the right university</h3>
                <p>We pick programs that match your grades and budget, then build applications that get offers.</p>
                <ul className="ck">
                  <li>University shortlist</li>
                  <li>SOP, CV &amp; motivation letter</li>
                  <li>uni-assist &amp; direct applications</li>
                  <li>APS certificate</li>
                </ul>
                <Link href="/study-in-germany" className="lnk">
                  Explore admissions →
                </Link>
              </div>
              <div className="b-adm-i">
                <img src="/img/admissions.jpg" alt="Students planning applications together" loading="lazy" />
              </div>
            </div>
            <div className="b-visa">
              <div className="eyebrow">02 · Visa &amp; arrival</div>
              <h3>Get your visa, stress-free</h3>
              <ul className="ck red">
                <li>Blocked account &amp; insurance</li>
                <li>Embassy appointment booking</li>
                <li>Page-by-page file review</li>
                <li>Mock visa interviews</li>
                <li>Housing &amp; pre-departure</li>
              </ul>
              <div className="passport" aria-hidden="true">
                <svg viewBox="0 0 210 190" fill="none">
                  <g transform="rotate(-8 90 85)">
                    <rect x="38" y="12" width="104" height="140" rx="10" fill="#11306B" stroke="#3B5C99" strokeWidth="2" />
                    <circle cx="90" cy="62" r="20" stroke="#C3CFDF" strokeWidth="2.5" />
                    <path d="M70 62h40M90 42c8 8 8 32 0 40M90 42c-8 8-8 32 0 40" stroke="#C3CFDF" strokeWidth="2" />
                    <text x="90" y="104" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="3" fill="#C3CFDF">PASSPORT</text>
                  </g>
                  <g transform="translate(8 22) rotate(-14 150 118)">
                    <rect x="112" y="98" width="78" height="40" rx="6" stroke="#FF6B66" strokeWidth="3" />
                    <text x="151" y="116" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FF6B66">VISA</text>
                    <text x="151" y="130" textAnchor="middle" fontSize="8.5" fontWeight="800" letterSpacing="1.5" fill="#FF6B66">APPROVED</text>
                  </g>
                </svg>
              </div>
              <Link href="/study-in-germany#costs" className="btn btn-white">
                Explore visa support →
              </Link>
            </div>
            <div className="card b-sch">
              <div className="eyebrow">03 · Scholarships</div>
              <h3>Study abroad, fully funded</h3>
              <p>We match your profile to scholarships and prepare a strong application.</p>
              <div className="tags">
                <span className="tagp">DAAD</span>
                <span className="tagp">Erasmus Mundus</span>
                <span className="tagp">KNB</span>
              </div>
              <Link href="/scholarships" className="lnk">
                See scholarships →
              </Link>
            </div>
            <div className="card b-inc">
              <div className="eyebrow">04 · Also included</div>
              <h3>Everything after the visa</h3>
              <ul>
                <li>
                  <b>IELTS preparation</b>
                  <small>Band-focused classes, online</small>
                </li>
                <li>
                  <b>Accommodation</b>
                  <small>Dorms and shared flats before you land</small>
                </li>
                <li>
                  <b>Pre-departure</b>
                  <small>Packing, documents, first-week checklist</small>
                </li>
                <li>
                  <b>Airport pickup</b>
                  <small>Someone waiting when you arrive</small>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Route */}
      <section className="band dark">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">Your route</div>
              <h2 style={{ marginTop: 14, color: "#fff" }}>
                <b>Apply, prepare, fly.</b>
                <br />
                Calm and on time.
              </h2>
            </div>
            <p className="lead">
              Most students start 6–9 months before their semester. We set every deadline for you and keep you on track.
            </p>
          </div>
          <div className="grid3" data-rv="">
            {route.map((r) => (
              <div key={r.n} className="rstep">
                <img src={r.img} alt={r.alt} loading="lazy" />
                <small>STEP {r.n}</small>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="band tint2" id="scholarships">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">Scholarships</div>
              <h2 style={{ marginTop: 14 }}>
                Study abroad, <b>fully funded.</b>
              </h2>
            </div>
            <p className="lead">
              Fully funded scholarships are competitive, but not out of reach. We check which ones fit your profile, then
              help you build the motivation letter, CV and documents that get shortlisted.
            </p>
          </div>
          <div className="grid3" data-rv="">
            {scholarships.map((s) => (
              <div key={s.name} className="card sch">
                <div className="sch-r">
                  <Flag code={s.flag} />
                  {s.region.toUpperCase()}
                </div>
                <h3>{s.name}</h3>
                <div className="sch-f">{s.full}</div>
                <small>{s.by}</small>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t} className="tagp">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="ck red">
                  {s.perks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="sch-b">
                  <small>{s.deadline}</small>
                  <Link href="/contact#form" className="lnk">
                    Apply with us →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="card notsure">
            <div>
              <b>Not sure which scholarship you qualify for?</b>
              <p>
                Send us your profile. We&apos;ll tell you honestly where you stand. Scholarship rules and deadlines change
                every year, and we confirm them in your consultation.
              </p>
            </div>
            <div className="btns">
              <Link href="/scholarships" className="btn btn-out">
                All scholarships
              </Link>
              <Link href="#form" className="btn btn-red">
                Check my eligibility →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Free tools */}
      <section className="band tint">
        <div className="wrap">
          <div style={{ textAlign: "center" }}>
            <div className="eyebrow">Free tools</div>
            <h2 style={{ marginTop: 14 }}>
              Check yourself, <b>before you apply.</b>
            </h2>
          </div>
          <HomeTools />
        </div>
      </section>

      {/* FAQ */}
      <section className="band">
        <div className="wrap sec-head" style={{ alignItems: "start", marginBottom: 0 }}>
          <h2>
            Questions? <b>We&apos;ve got answers.</b>
          </h2>
          <div className="faq">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="band tint" id="how">
        <div className="wrap">
          <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 44px" }}>
            <div className="eyebrow">How it works</div>
            <h2 style={{ marginTop: 14 }}>
              Four simple steps. <b>We do the hard part.</b>
            </h2>
            <p className="lead" style={{ margin: "14px auto 0" }}>
              From your first form to your visa stamp, you always know what happens next.
            </p>
          </div>
          <div className="grid4 how" data-rv="">
            {howSteps.map((h) => (
              <div key={h.n} className={`card hw${h.n === 4 ? " last" : ""}`}>
                <div className="hw-top">
                  <b style={{ color: h.num }}>0{h.n}</b>
                  <span className={h.tag === "WhatsApp" ? "wa-tag" : undefined}>{h.tag}</span>
                </div>
                <i style={{ background: h.bar }} />
                <h3>{h.title}</h3>
                <p>{h.body}</p>
                <small>{h.time}</small>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link href="#form" className="btn btn-red pill">
              Get profile evaluation now →
            </Link>
            <ul className="ctaticks dark-ticks">
              <li>Free</li>
              <li>Takes 2 minutes</li>
              <li>WhatsApp reply within 24h</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Evaluation form */}
      <section className="band" id="form">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Free profile evaluation</div>
            <h2 style={{ marginTop: 14 }}>
              Not sure if you&apos;ll get in? <b>Let us check.</b>
            </h2>
            <p style={{ fontWeight: 700, marginTop: 24 }}>We know what you&apos;re worried about:</p>
            <ul className="worries">
              {worries.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="formwrap">
            <LeadForm variant="full" />
          </div>
        </div>
      </section>
    </>
  );
}
