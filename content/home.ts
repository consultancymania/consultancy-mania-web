/**
 * Editable content for the home page.
 *
 * IMPORTANT (before launch): the numbers in `stats` and the student stories
 * are placeholders from the design. Replace them with real, verifiable
 * figures, or remove them. Do not publish claims you cannot prove.
 */

export const heroStats = [
  { value: "100%", label: "refund if we can't get you admitted" },
  { value: "1", label: "advisor from shortlist to visa stamp" },
  { value: "24h", label: "WhatsApp reply after your evaluation" },
];

// TODO: replace with real numbers before launch (or remove this block).
export const stats = [
  { value: "1,200+", label: "students placed at German universities since we opened", color: "#0A2658" },
  { value: "96%", label: "visa approval rate on files we reviewed", color: "#DC2625" },
  { value: "80+", label: "public and private universities in our shortlist network", color: "#94A3B8" },
];

export const universities = ["TU Munich", "RWTH Aachen", "TU Berlin", "Universität Hamburg", "KIT Karlsruhe", "TU Dresden"];

export const problems = [
  {
    n: "01",
    tag: "Applications",
    img: "/img/problem-portals.jpg",
    problem: "Too many portals, too many rules",
    fix: "One plan, one advisor",
    body: "A dated roadmap, and we handle uni-assist, APS, insurance and the embassy with you.",
  },
  {
    n: "02",
    tag: "Visa",
    img: "/img/problem-visa.jpg",
    problem: "One weak document, lost intake",
    fix: "Page-by-page file review",
    body: "Every document checked before your appointment, plus mock visa interviews until you feel ready.",
  },
  {
    n: "03",
    tag: "Pricing",
    img: "/img/problem-fees.jpg",
    problem: "Surprise fees along the way",
    fix: "Fixed, upfront pricing",
    body: "One package price agreed on day one. Your first consultation is always free.",
  },
];

export const route = [
  {
    n: 1,
    title: "Apply",
    img: "/img/route-apply.jpg",
    alt: "Students applying online",
    body: "We shortlist programs that match your profile and submit strong applications before the deadlines.",
  },
  {
    n: 2,
    title: "Prepare",
    img: "/img/route-prepare.jpg",
    alt: "Students preparing documents",
    body: "Blocked account, insurance, APS and a fully reviewed visa file, plus mock interviews.",
  },
  {
    n: 3,
    title: "Fly",
    img: "/img/route-fly.jpg",
    alt: "Students arriving at university",
    body: "Housing booked, travel sorted, and a first-week checklist for registration and banking.",
  },
];

export const scholarships = [
  {
    region: "Germany",
    flag: "de",
    name: "DAAD",
    full: "German Academic Exchange Service",
    by: "Funded by the German government",
    tags: ["Master’s · PhD", "Fully funded"],
    perks: ["Monthly stipend for living costs", "Health insurance and travel allowance", "Master’s and PhD at German universities"],
    deadline: "Deadlines vary by course",
  },
  {
    region: "Europe",
    flag: "eu",
    name: "Erasmus Mundus",
    full: "Erasmus Mundus Joint Master’s",
    by: "Funded by the European Union",
    tags: ["Master’s", "Fully funded"],
    perks: ["Full tuition covered", "Monthly allowance plus travel and installation costs", "Study in two or more European countries"],
    deadline: "Most deadlines Oct – Feb",
  },
  {
    region: "Indonesia",
    flag: "id",
    name: "KNB",
    full: "Kemitraan Negara Berkembang Scholarship",
    by: "Funded by the Government of Indonesia",
    tags: ["Master’s · PhD", "Fully funded"],
    perks: ["Tuition and monthly living allowance", "Return flight and settlement allowance", "Indonesian language course before your degree"],
    deadline: "Opens once a year",
  },
];

export const faqs = [
  {
    q: "Is studying in Germany really low-cost?",
    a: "Most public universities charge little or no tuition — usually just a semester fee. You will still need to show funds for living costs through a blocked account.",
  },
  {
    q: "Do I need to speak German?",
    a: "Not for many Master’s programs taught in English. Bachelor’s programs are mostly in German, so you would need to learn German first. For English-taught programs, we help you prepare for IELTS.",
  },
  {
    q: "How long does the student visa take?",
    a: "Appointment wait times vary by embassy. We recommend starting 6–9 months before your semester so nothing is rushed.",
  },
  {
    q: "What is a blocked account?",
    a: "A special German bank account holding your living expenses for the first year, released monthly. The embassy requires it as proof of funds.",
  },
  {
    q: "Can I work while studying?",
    a: "Yes — international students can work part-time within legal limits. We explain the current rules during your session.",
  },
];

export const howSteps = [
  { n: 1, title: "You submit your profile", body: "Fill in our 2-minute form with your degree, CGPA and English test details.", tag: "You", time: "2 minutes", num: "#0A2658", bar: "#0A2658" },
  { n: 2, title: "We evaluate it carefully", body: "An advisor checks your eligibility, matching programs and admission chances.", tag: "Consultancy Mania", time: "Same day", num: "#0A2658", bar: "#DC2625" },
  { n: 3, title: "We contact you on WhatsApp", body: "If you’re eligible, you get a call with an honest plan and university shortlist.", tag: "WhatsApp", time: "Within 24 hours", num: "#1faa59", bar: "#1faa59" },
  { n: 4, title: "Admission to visa, handled", body: "We start your process: applications, blocked account, visa file and interview prep.", tag: "Consultancy Mania", time: "Until your visa", num: "#DC2625", bar: "#94A3B8" },
];

export const worries = [
  "Which course should I choose?",
  "Can I get admission with my CGPA?",
  "How do I write a strong LOM and CV?",
  "Which university fits my profile?",
  "What documents does the visa need?",
  "What if I make a mistake and lose the intake?",
];

export const visaDocs = [
  { title: "Valid passport", note: "At least 12 months validity" },
  { title: "Admission letter", note: "From a German university" },
  { title: "Academic transcripts", note: "Attested degrees & marksheets" },
  { title: "APS / evaluation", note: "Where required" },
  { title: "Blocked account proof", note: "Confirmation letter" },
  { title: "Health insurance", note: "Embassy-accepted policy" },
  { title: "Language certificate", note: "IELTS / TOEFL / German" },
  { title: "Motivation letter & CV", note: "We help you write these" },
];
