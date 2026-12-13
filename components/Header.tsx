"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Consultancy Mania home">
      <img src="/img/mark.png" alt="" width={50} height={44} />
      <span className="wm">
        <b>CONSULTANCY</b>
        <span>
          <i />
          <em>MANIA</em>
          <i />
        </span>
      </span>
    </Link>
  );
}

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M2 3.5 5 6.5 8 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GermanFlag = () => (
  <span className="flag">
    <i style={{ background: "#000" }} />
    <i style={{ background: "#DD0000" }} />
    <i style={{ background: "#FFCE00" }} />
  </span>
);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const current = (href: string) => (pathname === href ? "page" : undefined);
  const studyActive = pathname.startsWith("/study-in-germany");

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="rtag">100% REFUND GUARANTEE</span>
          <span>
            No admission, no fee. <b>If we can&apos;t get you admitted, you get your money back in full.</b>
          </span>
        </div>
      </div>
      <header>
        <div className="wrap hd">
          <Logo />
          <nav className="main" aria-label="Main">
            <Link href="/" aria-current={current("/")}>
              Home
            </Link>
            <div className="dd">
              <button
                aria-haspopup="true"
                style={studyActive ? { color: "var(--navy)", fontWeight: 700, borderBottomColor: "var(--red)" } : undefined}
              >
                Study <Chevron />
              </button>
              <div className="dd-menu">
                <div className="dd-panel">
                  <Link href="/study-in-germany" className="dd-item">
                    <span className="icn" style={{ width: 40, height: 40 }}>
                      <GermanFlag />
                    </span>
                    <span>
                      <b>Study in Germany</b>
                      <small>Universities, admissions, visa &amp; costs</small>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/scholarships" aria-current={current("/scholarships")}>
              Scholarships <span className="new">NEW</span>
            </Link>
            <Link href="/about" aria-current={current("/about")}>
              About us
            </Link>
          </nav>
          <div className="hd-r">
            <a href={site.whatsappUrl} className="btn btn-green hd-wa" target="_blank" rel="noopener">
              <span className="dot" style={{ background: "#fff" }} />
              WhatsApp
            </a>
            <Link href="/contact#form" className="btn btn-red">
              Free evaluation →
            </Link>
            <button
              className="burger"
              aria-expanded={open}
              aria-controls="mnav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </div>
        <nav className="mnav wrap" id="mnav" hidden={!open} aria-label="Mobile">
          <Link href="/">Home</Link>
          <Link href="/study-in-germany">Study in Germany</Link>
          <Link href="/scholarships">
            Scholarships <span className="new">NEW</span>
          </Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
          <div className="btns">
            <Link href="/contact#form" className="btn btn-red">
              Get free profile evaluation →
            </Link>
            <a href={site.whatsappUrl} className="btn btn-green" target="_blank" rel="noopener">
              <span className="dot" style={{ background: "#fff" }} />
              Talk on WhatsApp
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
