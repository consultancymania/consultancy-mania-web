import Link from "next/link";
import { site } from "@/lib/site";
import LeadForm from "@/components/LeadForm";

export default function ContactContent() {
  return (
    <>

  <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Contact</span></div>
      <div className="phero-g" style={{alignItems: 'start'}}>
        <div><div className="eyebrow">Contact us</div>
          <h1 style={{marginTop: 16}}>Talk to an advisor. <b className="r">Your first session is free.</b></h1>
          <p className="lead">We work fully online. Message us on WhatsApp, call, email or book a video consultation. Send your profile through the form and we reply within 24 hours.</p>
          <div className="btns"><a href={site.whatsappUrl} className="btn btn-green"><span className="dot" style={{background: '#fff'}} />Chat on WhatsApp</a><a href="#form" className="btn btn-out">Send your profile</a></div></div>
        <div className="grid2">
          <div className="card cc"><span className="icn" style={{background: 'var(--green-bg)'}}><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg></span><small>WhatsApp · fastest reply</small><div className="v" data-val="">{site.phoneDisplay}</div><div className="act"><a href={site.whatsappUrl} className="mini red" style={{background: 'var(--green)', borderColor: 'var(--green)'}}>Open chat</a><button className="mini" data-copy={site.phoneDisplay}>Copy</button></div></div>
          <div className="card cc"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span><small>Call us</small><div className="v" data-val="">{site.phoneDisplay}</div><div className="act"><button className="mini" data-copy={site.phoneDisplay}>Copy number</button></div></div>
          <div className="card cc"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={5} width={18} height={14} rx={2} /><path d="m3 7 9 6 9-6" /></svg></span><small>Email</small><div className="v" data-val="" style={{fontSize: '14.5px'}}>{site.email}</div><div className="act"><button className="mini" data-copy={site.email}>Copy email</button></div></div>
          <div className="card cc"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x={3} y={6} width={13} height={12} rx={2} /><path d="m16 10 5-3v10l-5-3" /></svg></span><small>Video consultation</small><div className="v" style={{fontSize: 16}}>Google Meet or Zoom, at a time that suits you</div><div className="act"><a className="mini" href="#form">Book a call</a></div></div>
        </div></div></div></section>
  <section className="band" id="form"><div className="wrap">
      <div className="split">
        <LeadForm variant="contact" />
        <div style={{display: 'grid', gap: 20}}>
          <div className="onl"><span className="icn" style={{background: '#1E3A6E'}}><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={9} /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span><h3>We work 100% online</h3><p>No office visit needed. Everything happens over video calls, WhatsApp and email, so students from any city in Pakistan can work with us.</p><ul className="ck red"><li>Free first consultation on video</li><li>Documents shared securely online</li><li>Updates on WhatsApp at every stage</li></ul></div>
          <div className="card"><h3>Advisor hours</h3><div className="hours" style={{marginTop: 14}}><div><span>Monday – Friday</span><span>11:00 – 19:00</span></div><div><span>Saturday</span><span>11:00 – 16:00</span></div><div><span>Sunday</span><span style={{color: 'var(--muted-2)'}}>Closed</span></div></div><p style={{fontSize: '13.5px', color: 'var(--muted-2)', marginTop: 12}}>Message us any time on WhatsApp. We reply within these hours.</p></div>
        </div></div></div></section>
  <section className="band tint"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">After you reach out</div><h2 style={{marginTop: 14}}>What happens <b>next.</b></h2></div><p className="lead">No sales calls and no pressure. You get a straight answer about your chances.</p></div>
      <div className="steps3" data-rv="">
        <div><span className="k">1</span><div><h3>We review your profile</h3><p style={{marginTop: 6}}>An advisor checks your grades, English score and goals on the same day.</p></div></div>
        <div><span className="k">2</span><div><h3>We message you</h3><p style={{marginTop: 6}}>Within 24 hours on WhatsApp, with an honest view of your options.</p></div></div>
        <div><span className="k" style={{background: 'var(--red)'}}>3</span><div><h3>Free consultation</h3><p style={{marginTop: 6}}>Over a video call. You leave with a shortlist and a dated plan.</p></div></div>
      </div></div></section>
  <section className="band"><div className="wrap sec-head" style={{alignItems: 'start', marginBottom: 0}}>
      <div><h2>Before you <b>get in touch.</b></h2></div>
      <div className="faq">
        <details open><summary>Is the first consultation really free?</summary><p>Yes. The first session is free, with no obligation. If you decide to work with us, we agree one fixed package price in writing.</p></details>
        <details><summary>Do you have an office I can visit?</summary><p>Not yet. We work fully online for now, over video calls and WhatsApp, so you can work with us from anywhere in Pakistan.</p></details>
        <details><summary>What should I prepare?</summary><p>Your latest transcripts or marksheets, degree, English test result if you have one, and your passport. Clear phone photos are fine for the first session.</p></details>
        <details><summary>Can my parents join?</summary><p>Of course. Parents are welcome to join the video call, especially when we discuss costs and the blocked account.</p></details>
      </div></div></section>

    </>
  );
}
