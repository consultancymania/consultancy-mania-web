import Link from "next/link";
import { site } from "@/lib/site";

export default function AboutContent() {
  return (
    <>

  <section className="phero"><div className="wrap">
      <div className="crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>About us</span></div>
      <div className="phero-g">
        <div><div className="eyebrow">About Consultancy Mania</div>
          <h1 style={{marginTop: 16}}>Built in Karachi. <b className="r">Built around your admission.</b></h1>
          <p className="lead">We are a study abroad consultancy from Karachi, working fully online with students across Pakistan. We help Pakistani students choose the right university, apply properly, win scholarships and get their visa, with one advisor and one fixed price.</p>
          <div className="btns"><Link href="/contact#form" className="btn btn-red">Book free consultation →</Link><a href="#team" className="btn btn-out">Meet our founder</a></div></div>
        <div className="himg"><img src="/img/group.jpg" alt="Students sitting together outdoors" style={{objectPosition: 'center 60%'}} />
          <div className="float"><div style={{display: 'flex', gap: 12, alignItems: 'center'}}><span className="icn red"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg></span><div><b>100% online</b><div style={{fontSize: '13.5px', color: 'var(--muted-2)'}}>Video calls and WhatsApp, from anywhere</div></div></div></div></div>
      </div></div></section>
  <section className="band"><div className="wrap sec-head" style={{alignItems: 'start', marginBottom: 0}}>
      <div><div className="eyebrow">Our story</div><h2 style={{marginTop: 14}}>Why we started <b>Consultancy Mania.</b></h2></div>
      <div className="story"><p>Too many students lose a whole intake to wrong advice, a missing document or an agent who stops answering after the fee is paid.</p>
        <p>We saw it happen to friends and family. Applications sent to programs they could never get into. Visa files refused over one weak page. Fees that kept growing at every step.</p>
        <p>So we built the consultancy we wished we had: a written plan from day one, one advisor who answers on WhatsApp, a fixed price, and a full refund if we can’t get you admitted.</p></div>
    </div></section>
  <section className="band tint"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">What we promise</div><h2 style={{marginTop: 14}}>How we work <b>with every student.</b></h2></div><p className="lead">These four rules apply to every file we take on, whether you are applying for a Bachelor’s, a Master’s or a scholarship.</p></div>
      <div className="grid4" data-rv=""><div className="card val"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={8} r={4} /><path d="M4 21a8 8 0 0 1 16 0" /></svg></span><h3>One advisor</h3><p>One named advisor handles your file from first call to visa decision.</p></div><div className="card val"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.5" /></svg></span><h3>Fixed price</h3><p>One package price agreed in writing on day one, with no hidden extras.</p></div><div className="card val"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg></span><h3>Full refund</h3><p>If we can’t get you admitted to a university, you get your money back in full.</p></div><div className="card val"><span className="icn"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#0A2658" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg></span><h3>Straight answers</h3><p>If your profile needs work, we tell you what to fix before you apply.</p></div></div>
    </div></section>
  <section className="band" id="team"><div className="wrap">
      <div className="founder">
        <div className="fvid" role="img" aria-label="Founder video placeholder"><span className="vt">FOUNDER VIDEO</span><span className="play"><svg width={22} height={24} viewBox="0 0 20 22"><path d="M3 2.5v17l14-8.5z" fill="#fff" /></svg></span><div className="fcap"><b>Usama Rahman Ch</b><small>Why I started Consultancy Mania</small></div></div>
        <div className="fbody">
          <div className="eyebrow">Meet our founder</div>
          <h2 style={{marginTop: 14}}>Usama Rahman Ch</h2>
          <div className="frole">Founder, Consultancy Mania</div>
          <blockquote>“Every student who talks to us should leave knowing exactly where they stand and what to do next. That is the standard I built this consultancy on.”</blockquote>
          <p className="fp">Usama leads Consultancy Mania and stays involved in student cases, from the first consultation to the visa decision. He built the company around one advisor per student, a fixed price agreed upfront, and a full refund if a student is not admitted.</p>
          <ul className="ck" style={{marginTop: 22}}><li>Personally reviews student profiles and shortlists</li><li>Sets our fixed-price packages and refund guarantee</li><li>Builds partnerships with universities and scholarship programs</li></ul>
          <div className="btns" style={{marginTop: 28}}><Link href="/contact#form" className="btn btn-red">Book a consultation →</Link><a href={site.instagramUrl} className="btn btn-out">Watch on Instagram</a></div>
        </div></div>
    </div></section>
  <section className="band tint2" id="working" style={{borderTop: '1px solid var(--line-2)', borderBottom: '1px solid var(--line-2)'}}><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">Working with us</div><h2 style={{marginTop: 14}}>From first call <b>to first week abroad.</b></h2></div><p className="lead">Most students start with us 6–9 months before their semester. Here is how that time is spent.</p></div>
      <ol className="wsteps" data-rv="">
        <li><span className="wn">1</span><span className="ww">Week 1</span><h3>Free consultation</h3><p>We review your grades, budget and goals over a video call.</p></li>
        <li><span className="wn">2</span><span className="ww">Months 1–2</span><h3>Shortlist &amp; apply</h3><p>5–8 programs that fit your profile, with strong applications.</p></li>
        <li><span className="wn">3</span><span className="ww">Months 3–5</span><h3>Offer &amp; visa</h3><p>Blocked account, file review and mock visa interviews.</p></li>
        <li><span className="wn">4</span><span className="ww">Arrival</span><h3>Fly &amp; settle</h3><p>Housing, registration and a checklist for your first week.</p></li>
      </ol>
    </div></section>
  <section className="band"><div className="wrap">
      <div className="sec-head"><div><div className="eyebrow">Where we send students</div><h2 style={{marginTop: 14}}>Three destinations. <b>One process.</b></h2></div><p className="lead">We focus on the routes we know best, so our advice is specific, current and tested.</p></div>
      <div className="grid3" data-rv="">
        <Link href="/study-in-germany" className="card" style={{display: 'grid', gap: 12}}><span className="chip" style={{justifySelf: 'start'}}><span className="flag"><i style={{background: '#000'}} /><i style={{background: '#DD0000'}} /><i style={{background: '#FFCE00'}} /></span>Germany</span><h3>Study in Germany</h3><p style={{color: 'var(--muted)', fontSize: 15}}>Public universities with little or no tuition, and many English-taught Master’s programs.</p><span className="lnk">Explore Germany →</span></Link>
        <Link href="/scholarships" className="card" style={{display: 'grid', gap: 12}}><span className="chip" style={{justifySelf: 'start'}}><span className="flag f-eu"><i /></span>Europe</span><h3>Erasmus Mundus</h3><p style={{color: 'var(--muted)', fontSize: 15}}>Fully funded joint Master’s degrees across two or more European countries.</p><span className="lnk">See scholarships →</span></Link>
        <Link href="/scholarships" className="card" style={{display: 'grid', gap: 12}}><span className="chip" style={{justifySelf: 'start'}}><span className="flag f-id"><i style={{background: '#CE1126'}} /><i style={{background: '#fff'}} /></span>Indonesia</span><h3>KNB Scholarship</h3><p style={{color: 'var(--muted)', fontSize: 15}}>Government-funded Master’s and PhD places at Indonesian universities.</p><span className="lnk">See scholarships →</span></Link>
      </div></div></section>

    </>
  );
}
