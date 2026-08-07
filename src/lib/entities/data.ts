import { hospitalDoctors } from "./doctors";
import type { EntityPageData } from "./types";

const sharedLocationNote =
  "Exact centre address and OPD timings to be confirmed by Wish2Care before launch.";

export const entities: EntityPageData[] = [
  {
    slug: "hospital",
    name: "Hospital",
    tier: "flagship",
    enquiryCategory: "hospital",
    eyebrow: "Wish2Care Hospital",
    headline: "Multi specialty hospital care, connected to the rest of your journey.",
    summary:
      "A 20 bed multi specialty hospital with a full clinical panel, cashless facilitation support, and clear links into polyclinic, diagnostics, pharmacy, and follow up care across the Wish2Care ecosystem.",
    stats: [
      { value: "20", label: "Beds" },
      { value: "14", label: "Departments" },
      { value: "24", label: "Consultants on panel" },
      { value: "Cashless", label: "Facility support" },
    ],
    overview: [
      "Wish2Care Hospital brings inpatient, surgical, and specialist care under one clinical family, so a hospital stay does not cut you off from the rest of your care path.",
      "The hospital sits inside the wider Wish2Care ecosystem: outpatient follow ups, diagnostics, pharmacy, wellness, and insurance guidance remain easy to reach after discharge.",
      "Our clinical approach is grounded in Care, Compassion, and Trust: clear categories of service, honest communication, and continuity beyond a single admission.",
    ],
    whoFor: [
      {
        title: "Families needing inpatient care",
        text: "When a condition needs observation, surgery, or specialist oversight beyond an outpatient visit.",
      },
      {
        title: "Patients referred from our polyclinic",
        text: "A smooth step up into hospital care without repeating your whole story from scratch.",
      },
      {
        title: "People seeking cashless support",
        text: "Guidance for insurance and benefits facilitation as part of the admission journey.",
      },
    ],
    departments: [
      { name: "Cardiology", summary: "Heart care led by consultant cardiologists." },
      { name: "General & Laparoscopic Surgery", summary: "General, laparoscopic, and related surgical care." },
      { name: "Urology", summary: "Urology, uro oncology, and kidney related surgical support." },
      { name: "Neurosurgery", summary: "Brain, spine, and neurointervention support." },
      { name: "Nephrology", summary: "Kidney care and specialist nephrology consults." },
      { name: "Gastroenterology & Hepatology", summary: "Digestive and liver specialty care." },
      { name: "Orthopaedics & Spine", summary: "Bone, joint, and spine treatment." },
      { name: "Gynaecology & Obstetrics", summary: "Women’s health and obstetric care." },
      { name: "Paediatrics", summary: "Child health with consultant paediatric support." },
      { name: "ENT & Head-Neck Oncosurgery", summary: "Ear, nose, throat, and head neck surgical care." },
      { name: "Psychiatry", summary: "Mental health consultation and ongoing support." },
      { name: "Neurology", summary: "Neurological assessment and specialist care." },
      { name: "General Medicine", summary: "Broad medical care for common and complex presentations." },
      { name: "Physiotherapy & Rehabilitation", summary: "Recovery support after illness, injury, or surgery." },
    ],
    facilities: [
      "Inpatient beds with multi specialty clinical coverage",
      "Surgical and specialist pathways across key departments",
      "Cashless facility facilitation support",
      "Access to diagnostics, pharmacy, and emergency links in the ecosystem",
      "Cross referral into polyclinic and wellness for aftercare",
    ],
    location: {
      centre: "Wish2Care Hospital",
      address: "[Exact hospital address to be confirmed]",
      timings: "[OPD and visiting hours to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: [
      "[Accreditation / standards details to be confirmed]",
      "Wish2Care Trust framing for institutional accountability",
      "Evidence led care categories kept clear and honest",
    ],
    faqs: [
      {
        q: "Is Wish2Care Hospital a full multi specialty centre?",
        a: "Yes. It is a 20 bed multi specialty hospital backed by a 24 consultant panel across 14 departments, with clear links into the wider Wish2Care ecosystem.",
      },
      {
        q: "Do you support cashless treatment?",
        a: "Cashless facility support is available as part of the hospital pathway. Empanelled insurer and TPA details will be listed once Wish2Care confirms the final panel.",
      },
      {
        q: "Can I continue follow up outside the hospital after discharge?",
        a: "Yes. Polyclinic, diagnostics, pharmacy, wellness, and KAVACH sit in the same ecosystem so follow up does not have to restart elsewhere.",
      },
      {
        q: "How do I enquire about admission or a specialist?",
        a: "Use the enquiry form and choose Hospital. Your message is routed to the right team with that category already selected.",
      },
    ],
    doctors: hospitalDoctors,
    crossLinks: [
      { label: "Polyclinic", href: "/polyclinic" },
      { label: "Diagnostics", href: "/diagnostics" },
      { label: "Pharmacy", href: "/pharmacy" },
      { label: "Insurance & Benefits", href: "/insurance" },
      { label: "Ambulance & Emergency", href: "/ambulance" },
    ],
    cta: {
      title: "Need hospital care or a specialist path?",
      body: "Tell us what you need. We will route your enquiry to the hospital team.",
      label: "Enquire about Hospital",
    },
  },
  {
    slug: "polyclinic",
    name: "Polyclinic",
    tier: "flagship",
    enquiryCategory: "polyclinic",
    eyebrow: "Wish2Care Polyclinic",
    headline: "Everyday specialist care, close to home and work.",
    summary:
      "Outpatient consultations and multi specialty clinics for the visits that keep families well, with a clear step up into hospital care when needed.",
    stats: [
      { value: "OPD", label: "Multi specialty clinics" },
      { value: "Same family", label: "Clinical continuity" },
      { value: "Linked", label: "Hospital & diagnostics" },
      { value: "One form", label: "Simple enquiries" },
    ],
    overview: [
      "Wish2Care Polyclinic is built for the care people need most often: consultations, reviews, and specialty opinions without the friction of starting over at a new provider.",
      "When a case needs inpatient or surgical support, the same ecosystem can move you into Wish2Care Hospital with context already in place.",
    ],
    whoFor: [
      {
        title: "Families with routine or recurring needs",
        text: "Fever, reviews, chronic condition follow ups, and specialty consults.",
      },
      {
        title: "Patients stepping down from hospital care",
        text: "Continue recovery with outpatient visits that stay connected to your clinical story.",
      },
      {
        title: "Anyone seeking a clear first point of contact",
        text: "Start here when you are unsure whether you need clinic care or a hospital pathway.",
      },
    ],
    departments: [
      { name: "General Medicine", summary: "First line assessment and ongoing medical reviews." },
      { name: "Specialty OPDs", summary: "Access to consultants across key Wish2Care specialties." },
      { name: "Women’s & Child Health", summary: "Gynaecology and paediatric outpatient support." },
      { name: "Follow up Clinics", summary: "Structured reviews after treatment or discharge." },
      { name: "Preventive Consults", summary: "Early conversations that can lead into wellness or screening." },
      { name: "Referral Desk", summary: "Clear routing into diagnostics, hospital, or pharmacy when needed." },
    ],
    facilities: [
      "Multi specialty outpatient consultation rooms",
      "Linked diagnostics and pharmacy access",
      "Referral pathway into Wish2Care Hospital",
      "Support for families seeking a first clinical opinion",
    ],
    location: {
      centre: "Wish2Care Polyclinic",
      address: "[Exact polyclinic address to be confirmed]",
      timings: "[OPD timings to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: [
      "[Clinic standards / registrations to be confirmed]",
      "Operates as part of the Wish2Care clinical family",
    ],
    faqs: [
      {
        q: "Is the polyclinic only for minor issues?",
        a: "No. It covers everyday outpatient needs and specialty consults, and can escalate into hospital care when the clinical picture requires it.",
      },
      {
        q: "Will I see the same ecosystem if I need tests or medicines?",
        a: "Yes. Diagnostics and pharmacy are part of Wish2Care, so the next step stays inside one connected system.",
      },
      {
        q: "How do I book or enquire?",
        a: "Use the enquiry form with Polyclinic selected. Online appointment booking is out of scope for this website phase.",
      },
    ],
    crossLinks: [
      { label: "Hospital", href: "/hospital" },
      { label: "Diagnostics", href: "/diagnostics" },
      { label: "Wellness", href: "/wellness" },
      { label: "Pharmacy", href: "/pharmacy" },
    ],
    cta: {
      title: "Looking for an outpatient consult?",
      body: "Share your need and we will connect you with the polyclinic team.",
      label: "Enquire about Polyclinic",
    },
  },
  {
    slug: "wellness",
    name: "Wellness",
    tier: "flagship",
    enquiryCategory: "wellness",
    eyebrow: "Wish2Care Wellness",
    headline: "Preventive programmes built to keep you well.",
    summary:
      "Lifestyle led and preventive care that sits upstream of clinics and hospitals, so health is not only something you chase after symptoms appear.",
    stats: [
      { value: "Preventive", label: "Focus" },
      { value: "Lifestyle", label: "Programmes" },
      { value: "Linked", label: "To clinical care" },
      { value: "Community", label: "Reach" },
    ],
    overview: [
      "Wish2Care Wellness helps people build healthier routines before a crisis forces the conversation.",
      "Programmes stay connected to screening, polyclinic support, and KAVACH so prevention is practical, not abstract.",
    ],
    whoFor: [
      {
        title: "Individuals building better habits",
        text: "Nutrition, movement, stress, and preventive check in support.",
      },
      {
        title: "Families planning ahead",
        text: "Stay ahead of common risks with structured wellness pathways.",
      },
      {
        title: "Groups and communities",
        text: "Camps and programmes that meet people where they already gather.",
      },
    ],
    departments: [
      { name: "Preventive Health Plans", summary: "Structured plans for ongoing wellbeing." },
      { name: "Lifestyle Programmes", summary: "Practical support for daily health habits." },
      { name: "Community Wellness", summary: "Camps and group sessions beyond the clinic walls." },
      { name: "Screening Pathways", summary: "Clear routes into diagnostics when checks are due." },
      { name: "Return to Wellness", summary: "Support after illness or hospital recovery." },
      { name: "Digital Continuity", summary: "KAVACH linked habits between in person touchpoints." },
    ],
    facilities: [
      "Programme based wellness consultations",
      "Community and centre led sessions",
      "Links into diagnostics and clinical review when needed",
      "KAVACH as a companion for day to day prevention",
    ],
    location: {
      centre: "Wish2Care Wellness",
      address: "[Wellness centre / programme locations to be confirmed]",
      timings: "[Session timings to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: [
      "[Programme standards to be confirmed]",
      "Clear separation between wellness, screening, and clinical treatment",
    ],
    faqs: [
      {
        q: "Is wellness a replacement for medical care?",
        a: "No. Wellness sits in prevention and lifestyle support. Clinical diagnosis and treatment remain with polyclinic, hospital, and related services.",
      },
      {
        q: "Can wellness connect me to tests or doctors?",
        a: "Yes. When a programme surfaces the need for screening or clinical review, Wish2Care can route you into the right next service.",
      },
    ],
    crossLinks: [
      { label: "KAVACH", href: "/kavach" },
      { label: "Diagnostics", href: "/diagnostics" },
      { label: "Polyclinic", href: "/polyclinic" },
      { label: "SAFE Programme", href: "/safe" },
    ],
    cta: {
      title: "Want a preventive starting point?",
      body: "Tell us what you are working on and we will point you to the right wellness path.",
      label: "Enquire about Wellness",
    },
  },
  {
    slug: "safe",
    name: "SAFE Programme",
    tier: "flagship",
    enquiryCategory: "safe",
    eyebrow: "SAFE Programme",
    headline: "School Assessment for Excellence, built for student health and safety.",
    summary:
      "A structured school health programme that helps institutions assess, plan, and partner for student wellbeing with a clinical ecosystem behind it.",
    stats: [
      { value: "Schools", label: "Primary audience" },
      { value: "Structured", label: "Assessment model" },
      { value: "Partner", label: "Ready pathway" },
      { value: "Linked", label: "Clinical backup" },
    ],
    overview: [
      "SAFE is Wish2Care’s school focused programme: not a one day camp, but a clearer way for schools to understand student health and safety needs.",
      "It is built deep enough to grow into a microsite later, with partnership, methodology, and outcomes kept practical for school leaders.",
    ],
    whoFor: [
      {
        title: "School leadership teams",
        text: "Principals and administrators seeking a structured health partner.",
      },
      {
        title: "Trusts and education groups",
        text: "Multi campus groups that need a consistent assessment approach.",
      },
      {
        title: "Parent communities via schools",
        text: "When schools want a credible clinical ecosystem behind student health work.",
      },
    ],
    departments: [
      { name: "Health Assessment", summary: "Structured review of student health priorities." },
      { name: "Safety Review", summary: "Practical school safety and readiness conversations." },
      { name: "School Partnership", summary: "A clear path from first talk to ongoing collaboration." },
      { name: "Follow through", summary: "Links into Wish2Care services when action is needed." },
    ],
    facilities: [
      "School visit and assessment workflows",
      "Reporting designed for institutional decision making",
      "Access to the wider Wish2Care clinical family when follow up is required",
    ],
    location: {
      centre: "SAFE Programme desk",
      address: "[Programme coordination address to be confirmed]",
      timings: "[School partnership enquiry hours to be confirmed]",
      notes: "SAFE is delivered with schools on site and coordinated through Wish2Care.",
    },
    accreditation: [
      "[Methodology credentials / affiliations to be confirmed]",
      "Designed as an institutional programme, not a one off camp",
    ],
    deepSections: [
      {
        id: "what",
        title: "What SAFE is",
        body: "SAFE stands for School Assessment for Excellence. It gives schools a structured way to understand student health and safety needs with Wish2Care as the clinical partner behind the work.",
      },
      {
        id: "why",
        title: "Why it matters",
        body: "Student health is often handled in fragments: annual camps, scattered referrals, little continuity. SAFE helps schools move from ad hoc activity to a clearer plan.",
      },
      {
        id: "method",
        title: "Methodology",
        body: "Assessment, dialogue with school leadership, practical recommendations, and a pathway into Wish2Care services where follow through is needed.",
        bullets: [
          "Structured school assessment",
          "Clear findings school teams can act on",
          "Optional clinical and wellness follow through",
        ],
      },
      {
        id: "schools-get",
        title: "What schools get",
        body: "A partner that can assess, advise, and connect. Not only a report, but a route into care when students and families need the next step.",
      },
      {
        id: "partner",
        title: "How to partner",
        body: "Start with an enquiry as a school. Share your campus context, and the SAFE team will guide the next conversation.",
      },
    ],
    faqs: [
      {
        q: "Is SAFE only a health camp?",
        a: "No. SAFE is a structured school assessment and partnership programme. Camps may be part of delivery, but they are not the whole model.",
      },
      {
        q: "Can a single school enrol?",
        a: "Yes. Individual schools and larger education groups can both begin with a partnership enquiry.",
      },
      {
        q: "Does SAFE include treatment?",
        a: "SAFE assesses and guides. When clinical care is needed, Wish2Care’s wider ecosystem can take the next step.",
      },
    ],
    crossLinks: [
      { label: "Wellness", href: "/wellness" },
      { label: "Polyclinic", href: "/polyclinic" },
      { label: "Occupational Health", href: "/occupational-health" },
      { label: "KAVACH", href: "/kavach" },
    ],
    cta: {
      title: "Bring SAFE to your school",
      body: "Tell us about your campus and we will route your note to the SAFE team.",
      label: "Partner on SAFE",
    },
  },
  {
    slug: "occupational-health",
    name: "Occupational Health",
    tier: "supporting",
    enquiryCategory: "occupational-health",
    eyebrow: "Workplace health",
    headline: "Occupational health that goes beyond checkbox compliance.",
    summary:
      "Workplace screening and employer health programmes connected to Wish2Care clinics, diagnostics, and KAVACH.",
    stats: [
      { value: "Employers", label: "Primary audience" },
      { value: "Screening", label: "Workplace focus" },
      { value: "KAVACH", label: "Digital support" },
      { value: "Linked", label: "Clinical follow up" },
    ],
    overview: [
      "Wish2Care Occupational Health helps employers look after people at work with screening, compliance support, and a path into real care when something needs attention.",
      "Programmes can connect into KAVACH and the wider ecosystem instead of stopping at a report.",
    ],
    whoFor: [
      {
        title: "HR and people teams",
        text: "Annual checks, onboarding screens, and ongoing workplace health plans.",
      },
      {
        title: "Operations leaders",
        text: "Health support that fits shift patterns and worksite realities.",
      },
      {
        title: "Organisations wanting continuity",
        text: "Not only a camp day, but follow up through Wish2Care when needed.",
      },
    ],
    departments: [
      { name: "Pre employment checks", summary: "Structured screens for joining formalities." },
      { name: "Periodic medicals", summary: "Recurring workplace health assessments." },
      { name: "On site programmes", summary: "Employer led health activity with clinical backup." },
      { name: "KAVACH for teams", summary: "Digital prevention between formal checks." },
    ],
    facilities: [
      "Employer programme design support",
      "Screening linked to Wish2Care diagnostics",
      "Escalation into polyclinic or hospital care when required",
    ],
    location: {
      centre: "Occupational Health desk",
      address: "[Corporate programme desk address to be confirmed]",
      timings: "[Business enquiry hours to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: ["[Workplace health compliance framework to be confirmed]"],
    faqs: [
      {
        q: "Can you support multi location teams?",
        a: "Share your footprint in the enquiry form. Programme design depends on confirmed Wish2Care coverage and partner logistics.",
      },
      {
        q: "Is this only for compliance paperwork?",
        a: "Compliance can be part of it. The stronger offer is workplace health that still connects to clinical care and KAVACH.",
      },
    ],
    crossLinks: [
      { label: "KAVACH", href: "/kavach" },
      { label: "Diagnostics", href: "/diagnostics" },
      { label: "Wellness", href: "/wellness" },
      { label: "Insurance & Benefits", href: "/insurance" },
    ],
    cta: {
      title: "Planning workplace health?",
      body: "Tell us about your organisation and we will connect you with the occupational health team.",
      label: "Enquire for employers",
    },
  },
  {
    slug: "diagnostics",
    name: "Diagnostics",
    tier: "supporting",
    enquiryCategory: "diagnostics",
    eyebrow: "Diagnostics",
    headline: "Testing and imaging that feed the rest of your care path.",
    summary:
      "Diagnostic support designed to inform polyclinic, hospital, wellness, and workplace decisions without sending families into a disconnected lab maze.",
    stats: [
      { value: "Tests", label: "Clinical support" },
      { value: "Imaging", label: "Where available" },
      { value: "Linked", label: "To treating teams" },
      { value: "Clear", label: "Next steps" },
    ],
    overview: [
      "Wish2Care Diagnostics exists to answer clinical questions quickly and clearly, then hand the result back into the same ecosystem that ordered the test.",
      "Exact modality lists and centre wise availability will be published once Wish2Care confirms them.",
    ],
    whoFor: [
      {
        title: "Patients with clinician ordered tests",
        text: "Keep investigation and review inside one care family.",
      },
      {
        title: "Preventive and workplace screens",
        text: "Support wellness and occupational health programmes with reliable testing.",
      },
      {
        title: "Hospital and OPD pathways",
        text: "Faster decisions when treating teams and diagnostics stay connected.",
      },
    ],
    departments: [
      { name: "Pathology support", summary: "Core laboratory testing pathways." },
      { name: "Imaging support", summary: "Imaging where centre capability allows." },
      { name: "Package screens", summary: "Bundled checks for preventive and workplace use." },
      { name: "Report routing", summary: "Results that return to the right Wish2Care clinician." },
    ],
    facilities: [
      "[Diagnostic modality list to be confirmed per centre]",
      "Referral intake from Wish2Care clinicians and programmes",
      "Report sharing into continuing care pathways",
    ],
    location: {
      centre: "Wish2Care Diagnostics",
      address: "[Diagnostics centre address to be confirmed]",
      timings: "[Collection / imaging hours to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: ["[Lab / imaging accreditations to be confirmed]"],
    faqs: [
      {
        q: "Can I walk in without a Wish2Care clinician?",
        a: "Share your situation through the enquiry form. Intake rules can vary by test and will be confirmed by the diagnostics team.",
      },
      {
        q: "Will my doctor see the report?",
        a: "When care stays inside Wish2Care, diagnostics are meant to feed the treating team, not leave you carrying results alone.",
      },
    ],
    crossLinks: [
      { label: "Polyclinic", href: "/polyclinic" },
      { label: "Hospital", href: "/hospital" },
      { label: "Wellness", href: "/wellness" },
      { label: "Occupational Health", href: "/occupational-health" },
    ],
    cta: {
      title: "Need diagnostics support?",
      body: "Send your enquiry and we will route it to the diagnostics team.",
      label: "Enquire about Diagnostics",
    },
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    tier: "supporting",
    enquiryCategory: "pharmacy",
    eyebrow: "Pharmacy",
    headline: "Medication access with pharmacist counselling beside clinical care.",
    summary:
      "A pharmacy arm that supports prescriptions, counselling, and continuity after clinic or hospital visits.",
    stats: [
      { value: "Meds", label: "Access support" },
      { value: "Counsel", label: "Pharmacist guidance" },
      { value: "Linked", label: "To prescriptions" },
      { value: "Care", label: "Continuity" },
    ],
    overview: [
      "Wish2Care Pharmacy helps patients leave a consultation with a clearer medication path, including counselling support where appropriate.",
      "It is part of the ecosystem, not a disconnected retail counter.",
    ],
    whoFor: [
      {
        title: "Patients with active prescriptions",
        text: "Fill and understand medicines after OPD or hospital care.",
      },
      {
        title: "Caregivers managing complex regimens",
        text: "Practical counselling around timing, interactions, and adherence.",
      },
      {
        title: "Discharge and follow up cases",
        text: "Keep medication support connected to the treating pathway.",
      },
    ],
    departments: [
      { name: "Dispensing", summary: "Prescription fulfilment support." },
      { name: "Counselling", summary: "Pharmacist guidance for safer use." },
      { name: "Discharge support", summary: "Medication continuity after inpatient care." },
      { name: "Chronic care refills", summary: "Ongoing medicine access linked to reviews." },
    ],
    facilities: [
      "Prescription dispensing",
      "Pharmacist counselling",
      "Coordination with Wish2Care clinical teams",
    ],
    location: {
      centre: "Wish2Care Pharmacy",
      address: "[Pharmacy location to be confirmed]",
      timings: "[Pharmacy hours to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: ["[Pharmacy licence / compliance details to be confirmed]"],
    faqs: [
      {
        q: "Do you offer online medicine ordering here?",
        a: "Not in this website phase. Use the enquiry form for pharmacy related questions and centre guidance.",
      },
    ],
    crossLinks: [
      { label: "Polyclinic", href: "/polyclinic" },
      { label: "Hospital", href: "/hospital" },
      { label: "Insurance & Benefits", href: "/insurance" },
    ],
    cta: {
      title: "Questions about pharmacy support?",
      body: "We will send your note to the pharmacy team.",
      label: "Enquire about Pharmacy",
    },
  },
  {
    slug: "ambulance",
    name: "Ambulance & Emergency",
    tier: "supporting",
    enquiryCategory: "ambulance",
    eyebrow: "Emergency support",
    headline: "Emergency response support when minutes matter.",
    summary:
      "Ambulance and emergency support linked into Wish2Care’s clinical ecosystem, with clear enquiry and helpline paths for urgent coordination.",
    stats: [
      { value: "Urgent", label: "Response focus" },
      { value: "Linked", label: "Hospital pathway" },
      { value: "Helpline", label: "First contact" },
      { value: "Care", label: "Continuity after arrival" },
    ],
    overview: [
      "Wish2Care Ambulance & Emergency exists to support urgent movement into care and coordination with receiving clinical teams.",
      "For true emergencies, call local emergency services and the Wish2Care helpline as directed on the utility bar once the number is confirmed.",
    ],
    whoFor: [
      {
        title: "Families facing an urgent transfer need",
        text: "Coordination support into an appropriate care setting.",
      },
      {
        title: "Centres needing emergency linkage",
        text: "A clearer handoff into hospital care.",
      },
      {
        title: "Planned high risk transfers",
        text: "Where clinical teams request supported movement between points of care.",
      },
    ],
    departments: [
      { name: "Ambulance coordination", summary: "Urgent transport support pathways." },
      { name: "Emergency linkage", summary: "Handoff into receiving clinical teams." },
      { name: "Helpline routing", summary: "Fast direction for families seeking urgent help." },
    ],
    facilities: [
      "[Fleet / coverage details to be confirmed]",
      "Coordination with Wish2Care Hospital pathways",
      "Helpline based urgent enquiry routing",
    ],
    location: {
      centre: "Emergency coordination",
      address: "[Emergency desk details to be confirmed]",
      timings: "Urgent support intent: always reachable via confirmed helpline",
      notes: "Replace placeholder helpline before launch.",
    },
    accreditation: ["[Emergency service permissions to be confirmed]"],
    faqs: [
      {
        q: "Should I use the website during a life threatening emergency?",
        a: "No. Use local emergency numbers immediately. The website enquiry form is for coordination and non instantaneous requests.",
      },
    ],
    crossLinks: [
      { label: "Hospital", href: "/hospital" },
      { label: "Insurance & Benefits", href: "/insurance" },
      { label: "Contact", href: "/contact" },
    ],
    cta: {
      title: "Need emergency coordination support?",
      body: "For urgent situations use the helpline. For non immediate coordination, send an enquiry.",
      label: "Contact emergency desk",
    },
  },
  {
    slug: "insurance",
    name: "Insurance & Benefits",
    tier: "supporting",
    enquiryCategory: "insurance",
    eyebrow: "Insurance & Benefits",
    headline: "Guidance for cashless facilitation and benefits clarity.",
    summary:
      "Help families and employers understand insurance and benefits pathways connected to Wish2Care care, without pretending every insurer detail is already final.",
    stats: [
      { value: "Cashless", label: "Facilitation support" },
      { value: "Guidance", label: "Benefits clarity" },
      { value: "Linked", label: "Hospital admissions" },
      { value: "Employers", label: "Workplace benefits talks" },
    ],
    overview: [
      "Wish2Care Insurance & Benefits supports practical questions around cashless facilitation and benefits navigation alongside clinical care.",
      "Exact empanelled insurer and TPA lists will be published only after Wish2Care confirms them.",
    ],
    whoFor: [
      {
        title: "Families preparing for admission",
        text: "Understand cashless and documentation pathways earlier.",
      },
      {
        title: "Patients already in care",
        text: "Support around benefits questions tied to Wish2Care services.",
      },
      {
        title: "Employers reviewing health benefits",
        text: "Conversations that can sit beside occupational health programmes.",
      },
    ],
    departments: [
      { name: "Cashless facilitation", summary: "Support around cashless hospital pathways." },
      { name: "Documentation guidance", summary: "Help families prepare the right paperwork." },
      { name: "Benefits navigation", summary: "Clarify what a pathway may or may not cover." },
      { name: "Employer conversations", summary: "Benefits design talks linked to workplace health." },
    ],
    facilities: [
      "Insurance desk support linked to hospital admissions",
      "[Empanelled insurer / TPA list pending confirmation]",
      "Coordination with clinical and admin teams",
    ],
    location: {
      centre: "Insurance & Benefits desk",
      address: "[Desk location to be confirmed]",
      timings: "[Desk hours to be confirmed]",
      notes: sharedLocationNote,
    },
    accreditation: ["[Insurer empanelment details to be confirmed]"],
    faqs: [
      {
        q: "Which insurers are empanelled?",
        a: "That list is intentionally bracketed until Wish2Care confirms current empanelments. Ask through the enquiry form for the latest guidance.",
      },
    ],
    crossLinks: [
      { label: "Hospital", href: "/hospital" },
      { label: "Occupational Health", href: "/occupational-health" },
      { label: "Pharmacy", href: "/pharmacy" },
    ],
    cta: {
      title: "Need insurance or benefits guidance?",
      body: "Share your question and we will route it to the right desk.",
      label: "Enquire about Insurance",
    },
  },
  {
    slug: "kavach",
    name: "KAVACH",
    tier: "supporting",
    enquiryCategory: "kavach",
    eyebrow: "KAVACH app",
    headline: "Preventive health that travels with you between visits.",
    summary:
      "Wish2Care’s digital health platform for screening support, awareness, and healthier habits. Promoted here as an app to download, not as a patient portal inside this website.",
    stats: [
      { value: "App", label: "Digital platform" },
      { value: "Preventive", label: "Daily focus" },
      { value: "Workplace", label: "Programme ready" },
      { value: "Linked", label: "To real care" },
    ],
    overview: [
      "KAVACH extends Wish2Care beyond centre walls: reminders, preventive insight, and programme support that still connect back to human clinical teams.",
      "This website does not embed KAVACH login, records, or booking. Download and app access remain separate.",
    ],
    whoFor: [
      {
        title: "Individuals building habits",
        text: "Stay closer to prevention between clinic visits.",
      },
      {
        title: "Employers running programmes",
        text: "Digital support beside occupational health and screening.",
      },
      {
        title: "Families in the Wish2Care ecosystem",
        text: "A lighter touchpoint that still belongs to the same care family.",
      },
    ],
    departments: [
      { name: "Preventive insights", summary: "Lightweight guidance between visits." },
      { name: "Programme support", summary: "Useful for workplace and community initiatives." },
      { name: "Care linkage", summary: "Routes attention back to Wish2Care services when needed." },
      { name: "App access", summary: "Download and use outside this website." },
    ],
    facilities: [
      "Mobile app experience (separate from this website)",
      "Workplace and community programme hooks",
      "Clear handoff messaging into Wish2Care centres",
    ],
    location: {
      centre: "KAVACH digital platform",
      address: "Available via app download links once published",
      timings: "Digital access by app availability",
      notes: "No embedded login on wish2care website in this phase.",
    },
    accreditation: ["Digital product of the Wish2Care ecosystem"],
    faqs: [
      {
        q: "Can I log into KAVACH from this website?",
        a: "No. KAVACH is promoted and linked as a separate app. This site does not host patient login or clinical records.",
      },
      {
        q: "Does KAVACH replace doctors?",
        a: "No. It supports prevention and programme continuity. Clinical decisions stay with Wish2Care practitioners and centres.",
      },
    ],
    crossLinks: [
      { label: "Wellness", href: "/wellness" },
      { label: "Occupational Health", href: "/occupational-health" },
      { label: "SAFE Programme", href: "/safe" },
      { label: "Polyclinic", href: "/polyclinic" },
    ],
    cta: {
      title: "Ready for KAVACH?",
      body: "Ask for download guidance or programme use. App login stays outside this website.",
      label: "Ask about KAVACH",
    },
  },
];

export const entitySlugs = entities.map((entity) => entity.slug);

export function getEntityBySlug(slug: string) {
  return entities.find((entity) => entity.slug === slug);
}
