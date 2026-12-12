/* ============================================================
   ILMORA GLOBAL EDUCATION — Site Data
   Central place to update destinations, universities, services,
   FAQs and contact placeholders later. No code changes needed.
   ============================================================ */

/* ---------- Contact placeholders (replace with real details) ---------- */
window.SITE_CONTACT = {
  phone: "+880 1XXX-XXXXXX",          // placeholder phone
  whatsapp: "880XXXXXXXXXX",          // digits only, no '+' — used to build the wa.me link
  whatsappDisplay: "+880 1XXX-XXXXXX",
  email: "info@ilmoraglobal.com",     // placeholder email
  address: "Office Address (to be updated), Chattagram, Bangladesh",
  mapsQuery: "Chattagram, Bangladesh", // Google Maps search query until real address is provided
  facebook: "#",                       // replace with real page URL
  instagram: "#",
  linkedin: "#",
  youtube: "#",
};

/* ---------- Destinations ---------- */
/* photo: optional remote URL. When absent, a styled gradient + initials
   placeholder is shown automatically (never a broken image). */

window.MALAYSIA_DETAILS = {
  name: "Malaysia",
  tagline: "Our Main Study Destination",
  intro: "Malaysia is one of Asia's most popular destinations for international students. It combines internationally recognised universities, an affordable cost of living, a safe and multicultural environment and a large Bangladeshi student community — making it an excellent choice for students from Bangladesh.",
  why: [
    { title: "Globally Recognised Education", text: "Malaysian universities follow internationally benchmarked academic standards, and many programs are recognised worldwide." },
    { title: "Affordable Cost of Living", text: "Tuition and living costs are generally more affordable than in many Western destinations, offering strong value for quality education." },
    { title: "Multicultural Environment", text: "Students from all over the world study in Malaysia, creating a friendly and welcoming international community." },
    { title: "English-Medium Programs", text: "Most international student programs are taught in English, which is convenient for Bangladeshi students." },
    { title: "Close to Home", text: "Direct flights from Bangladesh and a familiar climate and culture make settling in much easier for students and comforting for parents." },
    { title: "Modern Student Life", text: "Well-developed campuses, student accommodation options and vibrant cities such as Kuala Lumpur offer a comfortable lifestyle." },
  ],
  education: "Malaysia offers both public and private higher education institutions, including universities, university colleges and colleges. Students can pursue Foundation, Diploma, Bachelor's, Master's and PhD programs across fields such as business, engineering, IT, medicine, Islamic studies, hospitality and creative arts.",
  support: [
    "Admission guidance — help choosing the right university and program for your qualifications.",
    "Student visa assistance — step-by-step guidance on documentation and the application process.",
    "Accommodation and arrival support — hostel guidance, airport pickup and initial settlement help.",
  ],
};

window.DESTINATIONS = [
  /* ---- Europe ---- */
  { name: "United Kingdom", region: "europe", intro: "Home to some of the world's oldest and most prestigious universities with internationally respected degrees.", why: "Shorter degree durations, world-class research institutions and a large international student community." },
  { name: "Sweden", region: "europe", intro: "A modern, innovative Nordic country known for high-quality education and a strong focus on sustainability.", why: "English-taught programs, innovation-driven learning and generous student support services." },
  { name: "Switzerland", region: "europe", intro: "A premium study destination famous for hospitality management, finance and cutting-edge research.", why: "Excellent universities, high living standards and strong industry connections." },
  { name: "Norway", region: "europe", intro: "A Scandinavian country with beautiful natural landscapes and respected public universities.", why: "High academic standards and a unique outdoor lifestyle alongside your studies." },
  { name: "Hungary", region: "europe", intro: "A central European destination offering affordable, quality education with a growing international student base.", why: "Lower tuition and living costs, historic universities and EU-wide recognition." },
  { name: "Italy", region: "europe", intro: "Rich in art, culture and history, Italy hosts respected universities across design, engineering and humanities.", why: "World-renowned design and architecture programs combined with affordable public universities." },
  { name: "Germany", region: "europe", intro: "Europe's largest economy, known for engineering excellence and strong universities.", why: "A global reputation for engineering and technology, plus a strong job market for graduates." },
  { name: "Portugal", region: "europe", intro: "A welcoming southern European country with warm climate and steadily growing universities.", why: "Affordable living costs, friendly culture and quality European education." },
  { name: "Poland", region: "europe", intro: "A central European education hub offering English-taught programs at competitive costs.", why: "Affordable tuition, growing international community and EU recognition." },
  { name: "Cyprus", region: "europe", intro: "A Mediterranean island with internationally oriented universities and pleasant weather.", why: "English-medium programs, moderate costs and a comfortable student lifestyle." },
  { name: "Latvia", region: "europe", intro: "A Baltic state offering focused, modern university education in a compact environment.", why: "Affordable programs, safe cities and a growing international student scene." },
  { name: "Lithuania", region: "europe", intro: "A Baltic country with strong universities in technology, business and social sciences.", why: "Quality education, reasonable costs and a welcoming student environment." },
  { name: "Turkey", region: "europe", intro: "A bridge between Europe and Asia with a rich cultural heritage and diverse universities.", why: "Culturally familiar environment for Bangladeshi students with a wide choice of universities." },
  /* ---- Asia & Oceania ---- */
  { name: "China", region: "asia", intro: "A rising global education hub with rapidly improving universities and modern cities.", why: "World-class engineering and technology programs and generous international opportunities." },
  { name: "Japan", region: "asia", intro: "A technologically advanced nation with disciplined, high-quality academic institutions.", why: "Excellent universities in science and technology plus rich cultural experience." },
  { name: "Australia", region: "asia", intro: "A leading destination for international students with globally ranked universities.", why: "High-quality education, multicultural cities and a supportive environment for overseas students." },
  { name: "New Zealand", region: "asia", intro: "A peaceful, scenic country known for quality education and a friendly atmosphere.", why: "Respected universities, safe environment and a balanced student lifestyle." },
];

/* ---------- Services ---------- */
window.SERVICES = [
  { icon: "🎓", title: "University Admission Assistance", items: ["University and program selection", "Application preparation", "Application submission assistance", "Offer letter processing assistance"], desc: "End-to-end guidance for choosing the right university and completing your applications correctly." },
  { icon: "🛂", title: "Student Visa Assistance", items: ["Guidance on visa documentation", "Application preparation support", "Visa process guidance"], desc: "Clear, step-by-step guidance through the student visa documentation and application process." },
  { icon: "🏠", title: "Accommodation Assistance", items: ["Student hostel guidance", "House and room rental assistance", "Accommodation arrangements"], desc: "Help finding safe and comfortable accommodation before and after you arrive." },
  { icon: "🩺", title: "Medical Checkup Assistance", items: ["Guidance regarding required medical examinations", "Medical appointment coordination"], desc: "Guidance on the medical examinations required for your destination and help coordinating appointments." },
  { icon: "🛬", title: "Airport Pickup", items: ["Airport reception arrangements", "Arrival guidance"], desc: "Arrangement of airport reception so you land safely and confidently on your first day abroad." },
  { icon: "📋", title: "Pre-departure Guidance", items: ["Travel preparation", "Important documents checklist", "Student orientation guidance"], desc: "Practical preparation sessions covering travel, documents and what to expect as a student abroad." },
  { icon: "🤝", title: "On-site Student Support", items: ["Initial settlement guidance", "Accommodation support", "General student assistance after arrival"], desc: "Continued assistance after you arrive — settling in, accommodation and everyday student needs." },
];

/* ---------- Universities ----------
   Category: "private" | "islamic" | "public"
   flag: optional note shown on the card.
   NOTE: Operating status and category should be verified before publication. */
window.UNIVERSITIES = {
  private: [
    { name: "Alpha University College" },
    { name: "City University Malaysia" },
    { name: "Lincoln University College" },
    { name: "King's University College", flag: "Name/category to be verified before publication." },
    { name: "SEGi University" },
    { name: "Universiti Tun Abdul Razak (UNIRAZAK)" },
    { name: "University of Cyberjaya" },
    { name: "MAHSA University" },
    { name: "Universiti Kuala Lumpur (UniKL)" },
    { name: "Asia Pacific University (APU)" },
    { name: "Taylor's University" },
    { name: "Sunway University" },
    { name: "UCSI University" },
    { name: "INTI International University" },
    { name: "Multimedia University (MMU)" },
    { name: "Limkokwing University of Creative Technology" },
    { name: "HELP University" },
    { name: "Binary University of Management & Entrepreneurship" },
    { name: "Manipal International University" },
    { name: "Quest International University" },
    { name: "Infrastructure University Kuala Lumpur (IUKL)" },
    { name: "Nilai University" },
    { name: "First City University College" },
  ],
  islamic: [
    { name: "International Islamic University Malaysia (IIUM)", flag: "Islamic university with public university status." },
    { name: "Universiti Sains Islam Malaysia (USIM)" },
    { name: "Al-Madinah International University (MEDIU)" },
    { name: "Universiti Islam Antarabangsa Sultan Abdul Halim Mu'adzam Shah (UniSHAMS)" },
    { name: "Kolej Universiti Islam Antarabangsa Selangor (KUIS)" },
  ],
  public: [
    { name: "University of Malaya (UM)" },
    { name: "Universiti Kebangsaan Malaysia (UKM)" },
    { name: "Universiti Putra Malaysia (UPM)" },
    { name: "Universiti Sains Malaysia (USM)" },
    { name: "Universiti Teknologi Malaysia (UTM)" },
  ],
};

window.UNI_CATEGORIES = [
  { id: "private", label: "Private Universities", blurb: "A wide range of institutions with modern campuses, industry-linked programs and flexible intakes." },
  { id: "islamic", label: "Islamic Universities", blurb: "Universities offering quality education with an Islamic academic environment and values." },
  { id: "public", label: "Public Universities", blurb: "Government-supported institutions with long-established academic reputations." },
];

/* ---------- Admission process ---------- */
window.ADMISSION_STEPS = [
  { n: 1, title: "Initial Consultation", text: "Meet our counsellors to discuss your academic background, goals and preferred destinations." },
  { n: 2, title: "University and Course Selection", text: "We help you shortlist universities and programs that match your qualifications and budget." },
  { n: 3, title: "Document Preparation", text: "Guidance on preparing academic transcripts, certificates, passport and other required documents." },
  { n: 4, title: "Application Submission", text: "We assist in completing and submitting your applications accurately and on time." },
  { n: 5, title: "Offer Letter Assistance", text: "Support in reviewing your offer letter and completing acceptance requirements." },
  { n: 6, title: "Student Visa Assistance", text: "Step-by-step guidance on visa documentation and the application process." },
  { n: 7, title: "Travel and Accommodation Preparation", text: "Help arranging accommodation, airport pickup and pre-departure essentials." },
  { n: 8, title: "Arrival and Student Support", text: "Continued support after arrival — settlement, orientation and everyday student needs." },
];

/* ---------- FAQs ---------- */
window.FAQS = [
  { q: "How can I study in Malaysia from Bangladesh?", a: "The general path is: choose a university and program, submit an application with your academic documents, receive an offer letter, then apply for a student visa. ILMORA GLOBAL EDUCATION can guide you through every one of these steps." },
  { q: "What academic qualifications do I need?", a: "Requirements vary by university, program and study level. Generally, SSC/HSC, A Levels, Diploma or Bachelor's qualifications can be suitable for different levels of study. Universities confirm the exact requirements for each program." },
  { q: "Can I apply after completing HSC?", a: "Yes. Students who have completed HSC can typically apply for Foundation, Diploma or Bachelor's programs, subject to the specific entry requirements of each university and program." },
  { q: "Which Malaysian universities can I apply to?", a: "You can apply to any Malaysian university or university college that accepts international students, including the private, Islamic and public universities listed on our Universities page." },
  { q: "Can you help me obtain an offer letter?", a: "We guide you through the application process — preparing documents, completing forms and submitting applications correctly — which improves your chances of receiving an offer letter. Admission decisions are always made by the university." },
  { q: "Do you provide student visa assistance?", a: "Yes. We provide guidance on visa documentation, application preparation and the overall visa process. Please note that final visa decisions are made by the immigration authorities." },
  { q: "Can you arrange student accommodation?", a: "We assist with student hostel guidance, house and room rental assistance and accommodation arrangements, so you have a safe place to stay before you travel." },
  { q: "Do you provide airport pickup?", a: "Yes, we help arrange airport reception for arriving students, along with arrival guidance and initial settlement support." },
  { q: "How can I contact ILMORA GLOBAL EDUCATION?", a: "You can reach us through the contact form on our Contact Us page, or by phone, WhatsApp, email or by visiting our office in Chattagram. Our full contact details are available on the Contact page." },
];

window.HOME_FAQ = window.FAQS.slice(0, 6);
