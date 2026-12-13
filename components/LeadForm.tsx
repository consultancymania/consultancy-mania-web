"use client";

import { FormEvent, useState } from "react";

type Variant = "contact" | "full";

function Pick({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="fld">
      <span>{label}</span>
      <div className="opts" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

const CITIES = ["Karachi", "Lahore", "Islamabad / Rawalpindi", "Other"];

/**
 * Lead capture form. Posts to /api/lead, which forwards the lead to
 * Google Sheets and/or email (see .env.example).
 */
export default function LeadForm({ variant = "contact" }: { variant?: Variant }) {
  const full = variant === "full";
  const [interest, setInterest] = useState("Study in Germany");
  const [level, setLevel] = useState("Master’s");
  const [gap, setGap] = useState("No gap");
  const [english, setEnglish] = useState("IELTS / PTE");
  const [intake, setIntake] = useState("Winter 2027");
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const name = (data.name ?? "").trim();
    const whatsapp = (data.whatsapp ?? "").trim();
    if (!name || !whatsapp) {
      setStatus({ kind: "err", text: "Add your name and WhatsApp number so an advisor can reach you." });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: full ? "home-evaluation" : "contact",
          interest: full ? undefined : interest,
          level,
          gap: full ? gap : undefined,
          english: full ? english : undefined,
          intake: full ? intake : undefined,
          page: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setSentName(name.split(" ")[0]);
      form.reset();
    } catch {
      setStatus({
        kind: "err",
        text: "Something went wrong while sending. Please try again, or message us on WhatsApp.",
      });
    } finally {
      setSending(false);
    }
  }

  if (sentName) {
    return (
      <div className="card" style={{ display: "grid", gap: 14, justifyItems: "start" }} aria-live="polite">
        <span className="icn" style={{ background: "var(--green-bg)", color: "var(--green-text)", fontWeight: 800 }}>
          ✓
        </span>
        <h3>Profile received, {sentName}!</h3>
        <p style={{ color: "var(--muted)" }}>
          Our team is evaluating your profile. If you&apos;re eligible, we&apos;ll WhatsApp you within 24 hours with your
          next steps.
        </p>
        <button type="button" className="btn btn-out" onClick={() => setSentName(null)}>
          Submit another profile
        </button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 18 }}>
      {full ? (
        <div>
          <h3 style={{ fontSize: 26 }}>Submit your profile for evaluation</h3>
          <p style={{ color: "var(--muted-2)", marginTop: 6, fontSize: 14.5 }}>Takes 2 minutes. Free, no obligation.</p>
        </div>
      ) : (
        <div>
          <div className="eyebrow">Free profile evaluation</div>
          <h2 style={{ marginTop: 12, fontSize: 34 }}>
            Send us <b>your profile.</b>
          </h2>
          <p style={{ color: "var(--muted-2)", marginTop: 8 }}>Takes 2 minutes. Free, no obligation.</p>
        </div>
      )}

      {full && <div className="fsec">Personal details</div>}
      <div className="fgrid">
        <div className="fld">
          <label htmlFor={`${variant}-name`}>Full name</label>
          <input id={`${variant}-name`} name="name" autoComplete="name" placeholder="e.g. Ahmed Khan" required />
        </div>
        <div className="fld">
          <label htmlFor={`${variant}-wa`}>WhatsApp number</label>
          <input id={`${variant}-wa`} name="whatsapp" type="tel" autoComplete="tel" placeholder="+92 3xx xxxxxxx" required />
        </div>
      </div>
      <div className="fgrid">
        <div className="fld">
          <label htmlFor={`${variant}-email`}>Email</label>
          <input id={`${variant}-email`} name="email" type="email" autoComplete="email" placeholder="you@email.com" />
        </div>
        <div className="fld">
          <label htmlFor={`${variant}-city`}>City</label>
          <select id={`${variant}-city`} name="city" defaultValue="Karachi">
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {full && <div className="fsec">Academic profile</div>}
      {!full && (
        <Pick
          label="I’m interested in"
          options={["Study in Germany", "Scholarships", "Not sure yet"]}
          value={interest}
          onChange={setInterest}
        />
      )}
      <Pick
        label={full ? "I want to apply for" : "Level"}
        options={full ? ["Studienkolleg", "Bachelor’s", "Master’s"] : ["Studienkolleg", "Bachelor’s", "Master’s", "PhD"]}
        value={level}
        onChange={setLevel}
      />
      <div className="fgrid">
        <div className="fld">
          <label htmlFor={`${variant}-deg`}>Last degree &amp; field</label>
          <input id={`${variant}-deg`} name="degree" placeholder="e.g. BS Computer Science" />
        </div>
        {full ? (
          <div className="fld">
            <label htmlFor={`${variant}-uni`}>University / board</label>
            <input id={`${variant}-uni`} name="university" placeholder="e.g. NED University" />
          </div>
        ) : (
          <div className="fld">
            <label htmlFor={`${variant}-cg`}>CGPA / percentage</label>
            <input id={`${variant}-cg`} name="cgpa" placeholder="e.g. 3.1 / 4.0 or 72%" />
          </div>
        )}
      </div>
      {full && (
        <>
          <div className="fgrid">
            <div className="fld">
              <label htmlFor="full-cg">CGPA / percentage</label>
              <input id="full-cg" name="cgpa" placeholder="e.g. 3.1 / 4.0 or 72%" />
            </div>
            <div className="fld">
              <label htmlFor="full-year">Passing year</label>
              <input id="full-year" name="passingYear" inputMode="numeric" placeholder="e.g. 2024" />
            </div>
          </div>
          <Pick label="Study gap" options={["No gap", "1–2 years", "3+ years"]} value={gap} onChange={setGap} />
          <Pick
            label="English proof"
            options={["IELTS / PTE", "MOI letter", "Not yet"]}
            value={english}
            onChange={setEnglish}
          />
          <div className="fgrid">
            <div className="fld">
              <label htmlFor="full-ielts">IELTS / PTE score (if any)</label>
              <input id="full-ielts" name="englishScore" placeholder="e.g. 6.5" />
            </div>
            <div className="fld">
              <label htmlFor="full-de">German level</label>
              <select id="full-de" name="germanLevel" defaultValue="None">
                {["None", "A1", "A2", "B1 or higher"].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
          <Pick
            label="Preferred intake"
            options={["Summer 2027", "Winter 2027", "Not sure"]}
            value={intake}
            onChange={setIntake}
          />
        </>
      )}
      <div className="fld">
        <label htmlFor={`${variant}-msg`}>{full ? "Anything else we should know?" : "Your question"}</label>
        <textarea
          id={`${variant}-msg`}
          name="message"
          placeholder={
            full
              ? "Work experience, preferred cities, budget…"
              : "Preferred intake, budget, English test score, anything else…"
          }
        />
      </div>
      {/* Honeypot: hidden from people, bots tend to fill it in */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button className="btn btn-red" type="submit" style={{ width: "100%" }} disabled={sending}>
        {sending ? "Sending…" : full ? "Get my free profile evaluation" : "Send my profile"}
      </button>
      {status && (
        <div className={`fmsg ${status.kind}`} aria-live="polite">
          {status.text}
        </div>
      )}
      <p style={{ fontSize: 13, color: "var(--muted-2)", textAlign: "center" }}>
        {full
          ? "If you’re eligible, we’ll contact you on WhatsApp within 24 hours."
          : "We reply on WhatsApp within 24 hours."}
      </p>
    </form>
  );
}
