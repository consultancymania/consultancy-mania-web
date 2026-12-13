"use client";

import Link from "next/link";
import { useState } from "react";
import { visaDocs } from "@/content/home";

const LEVELS = ["Bachelor’s", "Master’s", "Language"];
const GRADES = ["70%+", "55–70%", "Below 55%"];
const ENGLISH = ["IELTS 6.5+", "IELTS 6", "Not yet"];

function Opts({ label, options, value, onPick }: { label: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="fld">
      <span>{label}</span>
      <div className="opts opts-3" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Eligibility() {
  const [lvl, setLvl] = useState("Master’s");
  const [grd, setGrd] = useState("");
  const [eng, setEng] = useState("");

  let result = { title: "Answer all three to see your result", body: "Takes about 10 seconds.", tone: "idle" };
  if (lvl && grd && eng) {
    result =
      grd === "Below 55%" || eng === "Not yet"
        ? { title: "Possible — with some preparation", body: "Let’s plan a language test or foundation route together.", tone: "mid" }
        : { title: "Looking good! You’re likely eligible", body: "Book a free session to get your university shortlist.", tone: "ok" };
  }

  return (
    <div className="tool-g">
      <div>
        <h3 style={{ fontSize: 28 }}>Am I eligible?</h3>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>
          Three quick answers give you an instant indication. A free call gives you the full picture.
        </p>
        <div className={`eres ${result.tone}`} aria-live="polite">
          <i />
          <div>
            <b>{result.title}</b>
            <small>{result.body}</small>
          </div>
        </div>
        {result.tone !== "idle" && (
          <Link href="#form" className="btn btn-red" style={{ marginTop: 16 }}>
            Get my free evaluation →
          </Link>
        )}
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        <Opts label="I want to study" options={LEVELS} value={lvl} onPick={setLvl} />
        <Opts label="My last grades" options={GRADES} value={grd} onPick={setGrd} />
        <Opts label="English test" options={ENGLISH} value={eng} onPick={setEng} />
      </div>
    </div>
  );
}

function Checklist() {
  const [have, setHave] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const done = visaDocs.filter((_, i) => have[i]).length;
  const pct = Math.round((done / visaDocs.length) * 100);
  const msg =
    pct === 100
      ? "Your file is complete — let’s book your embassy appointment."
      : pct >= 50
        ? "Good progress! A few more documents to go."
        : "No worries — most students start here.";
  return (
    <div className="tool-g">
      <div>
        <h3 style={{ fontSize: 28 }}>Visa document checklist</h3>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>Tick off what you already have.</p>
        <div className="prog" aria-live="polite">
          <div className="prog-top">
            <b>
              {done} of {visaDocs.length} ready
            </b>
            <span>{pct}%</span>
          </div>
          <div className="prog-bar">
            <i style={{ width: `${pct}%` }} />
          </div>
          <small>{msg}</small>
        </div>
      </div>
      <div className="docs">
        {visaDocs.map((d, i) => (
          <label key={d.title} className="doc" data-on={!!have[i]}>
            <input type="checkbox" checked={!!have[i]} onChange={() => setHave((h) => ({ ...h, [i]: !h[i] }))} />
            <span className="box" aria-hidden="true">
              {have[i] ? "✓" : ""}
            </span>
            <span>
              <b>{d.title}</b>
              <small>{d.note}</small>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default function HomeTools() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <div className="tabs" role="tablist">
        {["Eligibility checker", "Document checklist"].map((t, i) => (
          <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>
      <div className="card tool">{tab === 0 ? <Eligibility /> : <Checklist />}</div>
    </>
  );
}
