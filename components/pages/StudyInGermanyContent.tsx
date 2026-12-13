import Link from "next/link";
import { site } from "@/lib/site";

export default function StudyInGermanyContent() {
  return (
    <>

  <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Study</span><span aria-hidden="true">/</span><span>Germany</span></div>
      <div className="phero-g">
        <div><div className="eyebrow" style={{display: 'flex', alignItems: 'center', gap: 10}}><span className="flag"><i style={{background: '#000'}} /><i style={{background: '#DD0000'}} /><i style={{background: '#FFCE00'}} /></span>Study in Germany</div>
          <h1 style={{marginTop: 16}}>World-class degrees. <b className="r">Little or no tuition.</b></h1>
          <p className="lead">Germany’s public universities rank among the best in Europe and most charge no tuition fees. Here is what it takes to get in, what it costs, and how we help you get there.</p>
          <div className="btns"><Link href="/contact#form" className="btn btn-red">Check my eligibility →</Link><a href="#costs" className="btn btn-out">See costs</a></div></div>
        <div className="himg"><img src="/img/building.jpg" alt="University building with students outside" />
          <div className="float"><div style={{fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: 'var(--red-text)'}}>TWO INTAKES A YEAR</div><div style={{display: 'flex', gap: 22, marginTop: 8}}><div><b style={{fontSize: 20}}>Winter</b><div style={{fontSize: 13, color: 'var(--muted-2)'}}>Starts October</div></div><div><b style={{fontSize: 20}}>Summer</b><div style={{fontSize: 13, color: 'var(--muted-2)'}}>Starts April</div></div></div></div></div>
      </div></div></section>
  <section className="band"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">Why Germany</div><h2 style={{marginTop: 14}}>Why students <b>choose Germany.</b></h2></div><p className="lead">For Pakistani students it is one of the most affordable routes to a European degree, with a clear path to work afterwards.</p></div>
      <div className="grid4" data-rv="">
        <div className="card why"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={9} /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2" /></svg></span><div className="big">€0</div><h3>Tuition at most public universities</h3><p>You pay a semester contribution instead. Baden-Württemberg is the main exception and charges non-EU students.</p></div>
        <div className="card why"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={9} /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span><div className="big">EN</div><h3>English-taught Master’s</h3><p>Hundreds of Master’s programs are taught fully in English, so German is not required to start.</p></div>
        <div className="card why"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={7} width={18} height={13} rx={2} /><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 13h18" /></svg></span><div className="big">140</div><h3>Full days of work a year</h3><p>Or 280 half days, plus student jobs on campus, to help with living costs while you study.</p></div>
        <div className="card why"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg></span><div className="big">18</div><h3>Months to find a job</h3><p>After graduating you can stay on a job-search permit and work any job in the meantime.</p></div>
      </div>
      <p style={{textAlign: 'center', fontSize: 14, color: 'var(--muted-2)', margin: '36px 0 18px'}}>Germany’s leading public universities accept international students</p>
      <div className="unis"><div><span className="uni-name">TU Munich</span></div><div><span className="uni-name">RWTH Aachen</span></div><div><span className="uni-name">TU Berlin</span></div><div><span className="uni-name">Universität Hamburg</span></div><div><span className="uni-name">KIT Karlsruhe</span></div><div><span className="uni-name">TU Dresden</span></div></div>
    </div></section>
  <section className="band tint"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">Requirements</div><h2 style={{marginTop: 14}}>What you need <b>to apply.</b></h2></div><p className="lead">Requirements depend on your level and the program. These are the usual starting points for Pakistani students.</p></div>
      <div className="grid2" data-rv="">
        <div className="card req"><div className="lvl">AFTER INTERMEDIATE / A-LEVELS</div><h3 style={{marginTop: 8, fontSize: 28}}>Bachelor’s</h3>
          <ul className="ck"><li>Intermediate (HSSC) or A-Levels with good marks</li><li>Usually a one-year Studienkolleg and its final exam before the degree</li><li>German at B1–C1 for most programs, which are taught in German</li><li>Some English-taught programs accept IELTS instead</li></ul>
          <div className="note">Not sure about Studienkolleg? We check whether your grades qualify for direct entry or the foundation year.</div></div>
        <div className="card req"><div className="lvl">AFTER A 4-YEAR BACHELOR’S</div><h3 style={{marginTop: 8, fontSize: 28}}>Master’s</h3>
          <ul className="ck red"><li>Recognised 16-year Bachelor’s in a related field</li><li>IELTS, TOEFL or an MOI letter for English-taught programs</li><li>CV, motivation letter and recommendation letters</li><li>APS certificate and uni-assist submission where required</li></ul>
          <div className="note">A lower CGPA does not rule you out. Program choice matters more, and that is where we help most.</div></div>
      </div></div></section>
  <section className="band" id="costs"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">Costs</div><h2 style={{marginTop: 14}}>What studying in Germany <b>costs.</b></h2></div><p className="lead">The main costs are living expenses, not tuition. Exact amounts change each year, so we confirm current figures in your consultation.</p></div>
      <div className="grid4" data-rv="">
        <div className="card cost"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 9 12 4l10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /></svg></span><h3>Tuition</h3><div className="amt">Mostly none</div><p>Public universities charge a semester contribution that usually covers your local transport ticket.</p></div>
        <div className="card cost"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={9} /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2" /></svg></span><h3>Blocked account</h3><div className="amt">Set each year</div><p>Proof of funds for your first year of living costs, released to you monthly. Required for the visa.</p></div>
        <div className="card cost"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg></span><h3>Health insurance</h3><div className="amt">Mandatory</div><p>Student health insurance is required for enrolment and the visa. We help you pick an accepted policy.</p></div>
        <div className="card cost"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg></span><h3>Visa &amp; documents</h3><div className="amt">One-time</div><p>Visa fee, translations, attestation and APS where required. We give you the full list upfront.</p></div>
      </div></div></section>
  <section className="band tint2" style={{borderTop: '1px solid var(--line-2)', borderBottom: '1px solid var(--line-2)'}}><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">Timeline</div><h2 style={{marginTop: 14}}>When to <b>start.</b></h2></div><p className="lead">Start 9–12 months before your semester. Many universities close applications around mid-July for winter and mid-January for summer, but each program sets its own deadline.</p></div>
      <div className="grid2" data-rv="">
        <div className="track"><h3>Winter intake</h3><p style={{color: 'var(--muted-2)', fontSize: 14, marginTop: 4}}>Semester starts in October</p>
          <div className="months"><span className="p">Oct</span><span className="p">Nov</span><span className="p">Dec</span><span className="a">Jan</span><span className="a">Feb</span><span className="a">Mar</span><span className="a">Apr</span><span className="a">May</span><span className="a">Jun</span><span className="a">Jul</span><span className="s">Aug</span><span className="s">Sep</span></div></div>
        <div className="track"><h3>Summer intake</h3><p style={{color: 'var(--muted-2)', fontSize: 14, marginTop: 4}}>Semester starts in April</p>
          <div className="months"><span className="p">Apr</span><span className="p">May</span><span className="p">Jun</span><span className="a">Jul</span><span className="a">Aug</span><span className="a">Sep</span><span className="a">Oct</span><span className="a">Nov</span><span className="a">Dec</span><span className="a">Jan</span><span className="s">Feb</span><span className="s">Mar</span></div></div>
      </div>
      <div className="legend"><span><i style={{background: '#DCE4EF'}} />Prepare: shortlist, tests, documents</span><span><i style={{background: 'var(--navy)'}} />Apply and wait for offers</span><span><i style={{background: 'var(--red)'}} />Visa, blocked account, travel</span></div>
    </div></section>
  <section className="band"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">After your degree</div><h2 style={{marginTop: 14}}>Study, work, <b>build your life in Germany.</b></h2></div><p className="lead">Germany wants its international graduates to stay. This is the path most of our students follow.</p></div>
      <div className="path" data-rv="">
        <div><span className="n">1</span><span className="when">WHILE STUDYING</span><h3>Study &amp; earn</h3><p>Work part-time, up to 140 full or 280 half days a year, plus student jobs on campus.</p></div>
        <div><span className="n" style={{borderColor: 'var(--red)'}}>2</span><span className="when">AFTER GRADUATION</span><h3>Find a job</h3><p>Stay up to 18 months on a job-search permit and work any job in the meantime.</p></div>
        <div><span className="n" style={{borderColor: 'var(--red)'}}>3</span><span className="when">WITH A JOB OFFER</span><h3>Work in Germany</h3><p>Switch to the EU Blue Card or a skilled-worker permit. Your family can join you.</p></div>
        <div><span className="n" style={{borderColor: 'var(--steel)'}}>4</span><span className="when">LONG TERM</span><h3>Settle</h3><p>Apply for permanent residence, sooner with a Blue Card and B1 German.</p></div>
      </div>
      <div className="warn"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#667085" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg><span>Immigration rules can change. We confirm the current rules for your case in your consultation.</span></div>
    </div></section>
  <section className="band tint"><div className="wrap sec-head" style={{alignItems: 'start', marginBottom: 0}}>
      <div><div className="eyebrow">Germany FAQ</div><h2 style={{marginTop: 14}}>Questions students <b>ask us most.</b></h2><div className="btns" style={{marginTop: 26}}><Link href="/contact#form" className="btn btn-red">Ask an advisor →</Link></div></div>
      <div className="faq">
        <details open><summary>Do I need to speak German?</summary><p>Not for many Master’s programs taught in English. Bachelor’s programs are mostly in German, so you would need to learn German first. For English-taught programs, we help you prepare for IELTS.</p></details>
        <details><summary>Can I get in with a low CGPA?</summary><p>Often, yes. Grade requirements vary a lot between programs. We shortlist programs where your profile is competitive instead of applying everywhere.</p></details>
        <details><summary>What is uni-assist?</summary><p>A central service many German universities use to check international applications. Some universities take applications directly. We handle both.</p></details>
        <details><summary>Do I need APS?</summary><p>Some applicants need an APS certificate to verify their academic documents. Whether it applies to you depends on your case, and we check this first.</p></details>
        <details><summary>How long does the visa take?</summary><p>Appointment waiting times vary by embassy and season. Starting 9–12 months early keeps you safe.</p></details>
      </div></div></section>

    </>
  );
}
