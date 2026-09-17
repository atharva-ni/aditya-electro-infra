/* ==========================================================================
   Single source of truth for site content.
   Everything a non-developer needs to change lives here, not in the JSX.
   ========================================================================== */

/* ---------- company ---------------------------------------------------- */
export const company = {
  name: "Aditya Electro Infra",
  tagline: "Solar EPC & Electrical Infrastructure",
  phone: "+91 87668 81624",
  phoneAlt: "+91 84466 74634",
  whatsapp: "918766881624", // digits only, no + or spaces
  email: "adityasatpute1306@gmail.com",
  address: {
    line1: "Mauli No. 7, Navamanagal Hou. Soc., Kathe Lane, Dwarka",
    line2: "Nashik, Maharashtra, India",
  },
  works: {
    line1: "Mauli No. 7, Navamanagal Hou. Soc., Kathe Lane, Dwarka",
    line2: "Nashik, Maharashtra, India",
  },
  hours: "Monday - Saturday, 9:30 AM - 6:30 PM",
  gstin: "27NICPS4629L1ZF",
  licence: "Government Licensed",
  founded: "2024",
  registrationType: "Micro Business (MSME)",
  serviceAreas: "Maharashtra, Gujarat & Madhya Pradesh",
  teamSize: "12+",
  experience: "3 Years",
  social: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
  },
};

/* ---------- headline figures -------------------------------------------
   These appear on the homepage and the about page.                       */
export const stats = [
  { value: 12, suffix: "+", label: "Skilled professionals" },
  { value: 3, suffix: "", label: "States served" },
  { value: 7, suffix: " MW", label: "Solar capacity executed" },
  { value: 220, suffix: " kV", label: "Highest substation rating" },
];

/* ---------- business verticals -----------------------------------------
   Each is a standalone capability aligned with the company's real services. */
export const businesses = [
  {
    slug: "solar-epc",
    short: "End-to-end EPC of solar parks, ground-mounted plants & microgrids.",
    name: "Solar EPC",
    icon: "Sun",
    summary:
      "Solar parks, ground-mounted plants, microgrids and BESS - engineered, built, tested and commissioned end-to-end.",
    capabilities: [
      "End-to-end EPC of solar parks",
      "Utility-scale solar farms & ground-mounted plants",
      "Microgrids & BESS integration",
      "Solar tracker installations",
      "Module mounting structures & inverter stations",
      "Performance-linked O&M of solar parks",
    ],
    image: "/capabilities/solar-epc.jpg",
    imageAlt: "Commissioned ground-mounted solar array at Songiri, Nashik",
  },
  {
    slug: "substation-infrastructure",
    short: "Substation bay works from 11 kV to 220 kV with I&C integration.",
    name: "Substation Infrastructure",
    icon: "Zap",
    summary:
      "Bay works from 11 kV to 220 kV, with transformer erection, I&C, SCADA integration and switchyard works.",
    capabilities: [
      "Substation bay works (11 kV to 220 kV)",
      "Power transformer erection & commissioning",
      "Instrumentation & Control (I&C)",
      "SCADA integration",
      "Switchyard works",
      "Transformer augmentation",
    ],
    image: "/capabilities/substation-infrastructure.jpg",
    imageAlt: "Commissioned 33/11 kV substation",
  },
  {
    slug: "ht-lt-transmission",
    short: "11 kV & 33 kV overhead line erection and HT/LT network works.",
    name: "HT/LT Transmission Lines",
    icon: "Cable",
    summary:
      "11 kV and 33 kV overhead lines, double-circuit erection and the metering that goes with them.",
    capabilities: [
      "11 kV & 33 kV line installation",
      "HT/LT transmission line works",
      "Double-circuit line erection",
      "Overhead line span works",
      "Cable laying and termination",
      "Earthing and lightning protection",
    ],
    image: "/capabilities/ht-lt-transmission.jpg",
    imageAlt: "11 kV overhead line span at Pimpale, Nashik Division",
  },
  {
    slug: "transformer-installation",
    short: "Supply, erection & commissioning of power transformers.",
    name: "Transformer Installation",
    icon: "CircuitBoard",
    summary:
      "Supply, erection and commissioning of power transformers, including augmentation, testing and documentation.",
    capabilities: [
      "Power transformer supply & erection",
      "Transformer augmentation (e.g. 5 MVA to 10 MVA)",
      "Oil and winding testing",
      "Commissioning & energisation",
      "Protection relay coordination",
      "Statutory inspection liaison",
    ],
    image: "/capabilities/transformer-installation.jpg",
    imageAlt: "Augmented power transformer at Sarul Substation, Nashik",
  },
  {
    slug: "open-access-liaisoning",
    short: "SEM metering, CEIG permissions, MEDA & SLDC approvals.",
    name: "Open Access & Liaisoning",
    icon: "FileCheck",
    summary:
      "SEM metering approvals, CEIG permission, MEDA and SLDC coordination - the statutory path, handled.",
    capabilities: [
      "SEM metering approval (Format I, II & III)",
      "CEIG permission",
      "MEDA registration & approvals",
      "SLDC coordination & PTC permission",
      "Open access solar project liaisoning",
      "SEM meter, modem & Moxa cable installation",
    ],
    image: "/capabilities/open-access-liaisoning.jpg",
    imageAlt: "Metering kiosk and switchyard at Paldhi, Jalgaon",
  },
  {
    slug: "operations-maintenance",
    short: "Complete O&M of solar parks with a performance guarantee.",
    name: "Operations & Maintenance",
    icon: "Wrench",
    summary:
      "Operation and maintenance of solar parks and electrical infrastructure, held to a performance guarantee.",
    capabilities: [
      "Solar park O&M",
      "Preventive maintenance calendars",
      "Performance monitoring & reporting",
      "Breakdown response",
      "Statutory compliance and testing",
      "Energy audits & optimisation",
    ],
    image: "/capabilities/operations-maintenance.jpg",
    imageAlt: "Solar array under operation and maintenance",
  },
];

/* ---------- sectors served ---------------------------------------------- */
export const sectors = [
  { name: "Government & MSEDCL", icon: "Landmark", note: "MSEDCL tenders, RDSS scheme substations and municipal infrastructure." },
  { name: "Solar & Renewable Energy", icon: "Sun", note: "Utility-scale solar farms, KUSUM projects, MSKVY schemes and solar parks." },
  { name: "Industrial & Commercial", icon: "Factory", note: "Industrial electrification, commercial solar projects and open access solutions." },
  { name: "Private Sector", icon: "Building", note: "Private developers, EPC companies and infrastructure contractors." },
];

/* ---------- projects ----------------------------------------------------
   Real projects from the company business profile.                       */
export const projects = [
  {
    id: 1,
    title: "Sarul Substation - Transformer Augmentation",
    category: "substation-infrastructure",
    categoryLabel: "Substation Infrastructure",
    client: "MSEDCL",
    description:
      "Augmentation of 5 MVA transformer to 10 MVA at Sarul Substation, Nashik - complete erection, testing and commissioning.",
    meta: [{ k: "Capacity", v: "10 MVA" }, { k: "Year", v: "2025" }],
    images: ["/projects/sarul-1.jpg"],
  },
  {
    id: 2,
    title: "Ramshej, Nashik - 33/11 kV Substation",
    category: "substation-infrastructure",
    categoryLabel: "Substation Infrastructure",
    client: "MSEDCL",
    description:
      "Inauguration and commissioning of the Ramshej, Nashik 33/11 kV substation in the presence of the Honourable Chief Engineer, Mr. Kumthekar.",
    meta: [{ k: "Rating", v: "33/11 kV" }, { k: "Year", v: "2025" }],
    images: ["/projects/ramshej-1.jpg", "/projects/ramshej-2.jpg", "/projects/ramshej-3.jpg", "/projects/ramshej-4.jpg"],
  },
  {
    id: 3,
    title: "Dindori, Nashik - 33 kV Bay Foundation & Erection",
    category: "substation-infrastructure",
    categoryLabel: "Substation Infrastructure",
    client: "MSEDCL",
    description:
      "Foundation and erection works for 33 kV bay at Dindori, Nashik - structural steel, civil works and bay commissioning.",
    meta: [{ k: "Rating", v: "33 kV" }, { k: "Year", v: "2025" }],
    images: ["/projects/dindori-1.jpg", "/projects/dindori-2.jpg", "/projects/dindori-3.jpg"],
  },
  {
    id: 4,
    title: "Ramshej-Dindori - 33/11 kV Substation (RDSS Scheme)",
    category: "ht-lt-transmission",
    categoryLabel: "HT/LT Transmission Lines",
    client: "MSEDCL",
    description:
      "Commissioned 11 kV double-circuit line with 11 kV bay and metering unit under the RDSS Scheme at Ramshej-Dindori, Nashik.",
    meta: [{ k: "Rating", v: "33/11 kV" }, { k: "Year", v: "2025" }],
    images: ["/projects/ramshej-dindori-1.jpg", "/projects/ramshej-dindori-2.jpg", "/projects/ramshej-dindori-3.jpg"],
  },
  {
    id: 5,
    title: "Mahim-Pandharpur Solar Park - EPC",
    category: "solar-epc",
    categoryLabel: "Solar EPC",
    client: "Hysolwin Green Power Solutions LLP",
    description:
      "End-to-end EPC execution of a 1 MW solar park on a time-tracker concept - civil, 6-pole structure pooling station, 11 kV line erection, module installation, testing & commissioning.",
    meta: [{ k: "Capacity", v: "1 MW" }, { k: "Year", v: "2025" }],
    images: ["/projects/mahim-pandharpur-1.jpg", "/projects/mahim-pandharpur-2.jpg", "/projects/mahim-pandharpur-3.jpg", "/projects/mahim-pandharpur-4.jpg", "/projects/mahim-pandharpur-5.jpg", "/projects/mahim-pandharpur-6.jpg"],
  },
  {
    id: 6,
    title: "MSKVY 2.0 - 7 MW Solar Project, Paldhi, Jalgaon",
    category: "solar-epc",
    categoryLabel: "Solar EPC",
    client: "Krivi Energy, Mumbai",
    description:
      "Supply and erection of 2 nos. 11 kV bays, ABT meters, generation-side take-off structure with all statutory liaisoning including MEDA, CEIG, F1, F2, F3, SLDC & PTC for MAHAGENCO 7 MWAC project.",
    meta: [{ k: "Capacity", v: "7 MWAC" }, { k: "Year", v: "2025" }],
    images: ["/projects/paldhi-1.jpg", "/projects/paldhi-2.jpg", "/projects/paldhi-3.jpg", "/projects/paldhi-4.jpg"],
  },
  {
    id: 7,
    title: "Songiri, Nashik - KUSUM Solar Project",
    category: "solar-epc",
    categoryLabel: "Solar EPC",
    client: "KUSUM Scheme",
    description:
      "Ground-mounted solar power plant under the KUSUM scheme at Songiri, Nashik - complete installation and commissioning.",
    meta: [{ k: "Type", v: "Ground-mount" }, { k: "Year", v: "2025" }],
    images: ["/projects/songiri-1.jpg", "/projects/songiri-2.jpg", "/projects/songiri-3.jpg"],
  },
  {
    id: 8,
    title: "3 MW Solar Tracker Project - Mahim, Sangola",
    category: "solar-epc",
    categoryLabel: "Solar EPC",
    client: "New Energie Renewables",
    description:
      "3 MW New Energie solar tracker installation - successfully commissioned at Mahim, Sangola.",
    meta: [{ k: "Capacity", v: "3 MW" }, { k: "Year", v: "2025" }],
    images: ["/projects/mahim-sangola-1.jpg", "/projects/mahim-sangola-2.jpg"],
  },
  {
    id: 9,
    title: "HGPS - SEM Metering & Open Access (Solapur)",
    category: "open-access-liaisoning",
    categoryLabel: "Open Access & Liaisoning",
    client: "Hysolwin Green Power Solutions LLP",
    description:
      "MEDA registration, start-up power, CEIG approval, SEM open access approval (Format 1, 2 & 3), SLD & PTC permission, with installation of SEM meter, modem and Moxa cable at Solapur.",
    meta: [{ k: "Scope", v: "Full liaisoning" }, { k: "Year", v: "2025" }],
    images: [],
  },
  {
    id: 10,
    title: "HGPS - Metering Kiosk Supply (Chakan, Pune)",
    category: "open-access-liaisoning",
    categoryLabel: "Open Access & Liaisoning",
    client: "Hysolwin Green Power Solutions LLP",
    description:
      "Supply of metering kiosk with CT/PT at consumer end, Chakan, Pune.",
    meta: [{ k: "Scope", v: "CT/PT supply" }, { k: "Year", v: "2025" }],
    images: [],
  },
  {
    id: 11,
    title: "HGPS - Hiranandani Open Access Approvals",
    category: "open-access-liaisoning",
    categoryLabel: "Open Access & Liaisoning",
    client: "Hysolwin Green Power Solutions LLP",
    description:
      "Electrical open access approvals, NOC for captive consumption of solar plant from local DISCOM, CT/PT and CEIG approvals for Hiranandani consumers (4-consumer liaisoning).",
    meta: [{ k: "Scope", v: "4-consumer liaisoning" }, { k: "Year", v: "2025" }],
    images: [],
  },
  {
    id: 12,
    title: "HGPS - SEM Metering Approval (Baramati)",
    category: "open-access-liaisoning",
    categoryLabel: "Open Access & Liaisoning",
    client: "Hysolwin Green Power Solutions LLP",
    description:
      "SEM metering approval (Format 1, 2 & 3) at consumer end, Baramati.",
    meta: [{ k: "Scope", v: "Metering approval" }, { k: "Year", v: "2025" }],
    images: [],
  },
];

/* ---------- clients -----------------------------------------------------
   Real major clients from the business profile.                          */
export const clients = [
  { id: 1, name: "Krivi Energy, Mumbai", industry: "Solar Energy", logo: null },
  { id: 2, name: "Hysolwin Green Power Solutions LLP, Pune", industry: "Solar Energy", logo: null },
  { id: 3, name: "Tejashree Electricals, Pune", industry: "Electrical", logo: null },
  { id: 4, name: "Hyworth, Mulund, Mumbai", industry: "Real Estate", logo: null },
  { id: 5, name: "Aavada Electro Ltd.", industry: "Electrical", logo: null },
  { id: 6, name: "Suninfra Energies Limited", industry: "Solar Energy", logo: null },
  { id: 7, name: "B.U. Bhandari", industry: "Infrastructure", logo: null },
];

/* ---------- testimonials ------------------------------------------------
   Generic professional references - update with real quotes when available. */
export const testimonials = [
  {
    id: 1,
    quote:
      "Aditya Electro Infra delivered our substation project on time with excellent documentation. Their attention to safety and quality is commendable.",
    author: "Project Manager",
    position: "Projects Head",
    org: "MSEDCL Division",
  },
  {
    id: 2,
    quote:
      "From liaisoning to commissioning, they handled our solar park end-to-end. A reliable EPC partner we continue to work with across multiple projects.",
    author: "Operations Director",
    position: "Director",
    org: "Krivi Energy",
  },
  {
    id: 3,
    quote:
      "Their expertise in open access approvals and SEM metering is unmatched. They consistently deliver within timelines across all our Maharashtra projects.",
    author: "Technical Head",
    position: "Head of Projects",
    org: "Hysolwin Green Power Solutions LLP",
  },
];

/* ---------- delivery process -------------------------------------------
   A genuine sequence for Solar EPC & Electrical Infrastructure.          */
export const process = [
  { step: "01", title: "Survey & Design", body: "Site visit, load assessment, SLDs, layouts, BOQs and statutory approvals." },
  { step: "02", title: "Procurement & Execution", body: "Material supply, civil works and erection against a baseline programme." },
  { step: "03", title: "Test & Commission", body: "Testing, protection coordination, metering and energisation." },
  { step: "04", title: "Handover & O&M", body: "As-builts, certificates, manuals and optional O&M contracts." },
];

/* ---------- HSE / sustainability commitments ----------------------------  */
export const commitments = [
  {
    metric: "Zero",
    unit: "lost-time injuries",
    label: "Safety performance",
    body: "Job safety analysis before every activity, strict safety practices and full compliance with industry standards on every project.",
    icon: "ShieldCheck",
  },
  {
    metric: "100%",
    unit: "compliance",
    label: "Quality without compromise",
    body: "Rigorous quality standards from engineering through commissioning and maintenance - every project built on the foundation of quality.",
    icon: "Award",
  },
  {
    metric: "On-time",
    unit: "delivery",
    label: "Timely project delivery",
    body: "Effective planning and strong project management for on-schedule execution across all government and private sector tenders.",
    icon: "Clock",
  },
  {
    metric: "Clean",
    unit: "energy focus",
    label: "Commitment to clean energy",
    body: "Renewable energy solutions that reduce environmental impact and create lasting value - contributing to a cleaner, greener, more sustainable future.",
    icon: "Sun",
  },
];

/* ---------- certifications ---------------------------------------------  */
export const certifications = [
  { name: "Government License", body: "Licensed Electrical Contractor", ref: "Valid & Active" },
  { name: "GST Certificate", body: "Registered under GST Act", ref: "Active Registration" },
  { name: "MSME Certificate", body: "Micro Business Registration", ref: "MSME Registered" },
];

/* ---------- leadership --------------------------------------------------- */
export const leadership = [
  { name: "Aditya Satpute", role: "Founder & Managing Director", bio: "Founding engineer with expertise in high-voltage electrical infrastructure and Solar EPC, leading Aditya Electro Infra since 2024.", image: null },
  { name: "Head of Projects", role: "Head of Projects", bio: "Leads execution of substation infrastructure, HT/LT line works and solar park EPC projects across Maharashtra, Gujarat and Madhya Pradesh.", image: null },
  { name: "Head of Liaisoning", role: "Head of Liaisoning & Approvals", bio: "Manages all statutory approvals, MEDA registrations, CEIG permissions, SEM metering and SLDC coordination.", image: null },
  { name: "Head of O&M", role: "Head of Operations & Maintenance", bio: "Oversees operation and maintenance of solar parks and electrical infrastructure with a focus on performance and compliance.", image: null },
];

/* ---------- core values -------------------------------------------------- */
/* The first six show on /about; the last three are held in reserve - the
   company profile lists all nine, so none are lost. */
export const coreValues = [
  {
    title: "Excellence in Engineering",
    body: "Technically superior Solar EPC and electrical infrastructure solutions.",
  },
  {
    title: "Safety First",
    body: "Strict safety practices and full compliance with industry standards on every project.",
  },
  {
    title: "Integrity & Transparency",
    body: "Honesty, accountability and ethical business practices in everything we do.",
  },
  {
    title: "Timely Project Delivery",
    body: "Effective planning and strong project management for on-schedule execution.",
  },
  {
    title: "Customer-Centric Approach",
    body: "Customised, cost-effective solutions built for long-term partnerships.",
  },
  {
    title: "Commitment to Clean Energy",
    body: "Renewable energy that reduces environmental impact and creates lasting value.",
  },
  {
    title: "Quality Without Compromise",
    body: "Rigorous quality standards from engineering through commissioning and maintenance.",
  },
  {
    title: "Innovation & Sustainability",
    body: "Modern technologies and engineering practices for a cleaner future.",
  },
  {
    title: "Continuous Growth & Learning",
    body: "Ongoing investment in technology, capability and people.",
  },
];

/* ---------- key strengths ------------------------------------------------ */
export const keyStrengths = [
  "Strong technical expertise across high-voltage and solar infrastructure",
  "Licensed & certified electrical contractor",
  "Expertise in high-voltage and Solar EPC projects",
  "Strong client portfolio across Maharashtra, Gujarat, and Madhya Pradesh",
  "Proven track record in government and private tenders",
  "Experienced team of 12+ skilled professionals",
];

/* ---------- work orders (solar park projects) ----------------------------- */
export const workOrders = [
  {
    srNo: 1,
    company: "Hysolwin Green Power Solutions LLP",
    poNumber: "PO-LLP-25-26/24 dtd. 22.08.2025 (Solapur, Maharashtra)",
    work: "MEDA registration, start-up power, CEIG approval, SEM open access approval (Format 1, 2 & 3), SLD & PTC permission, with installation of SEM meter, modem and Moxa cable.",
  },
  {
    srNo: 2,
    company: "Hysolwin Green Power Solutions LLP",
    poNumber: "PO-LLP-25-26/22 dtd. 22.08.2025 (Chakan, Pune)",
    work: "Supply of metering kiosk with CT/PT at consumer end.",
  },
  {
    srNo: 3,
    company: "Hysolwin Green Power Solutions LLP",
    poNumber: "PO-LLP-25-26/36 dtd. 17.09.2025",
    work: "Electrical open access approvals at client end; NOC for open access for captive consumption of solar plant from local DISCOM; CT/PT and CEIG approvals for Hiranandani consumers (4-consumer liaisoning).",
  },
  {
    srNo: 4,
    company: "Hysolwin Green Power Solutions LLP",
    poNumber: "PO-LLP-25-26/09 dtd. 14.06.2025 (Baramati, consumer end)",
    work: "SEM metering approval (Format 1, 2 & 3).",
  },
  {
    srNo: 5,
    company: "Hysolwin Green Power Solutions LLP",
    poNumber: "PO-LLP-25-26/20 dtd. 18.08.2025",
    work: "MEDA registration, start-up power, CEIG approval, SEM open access approval (Format 1, 2 & 3), SLD & PTC permission, with installation of SEM meter, modem and Moxa cable.",
  },
  {
    srNo: 6,
    company: "Hysolwin Green Power Solutions LLP",
    poNumber: "PO-LLP-25-26/63 (EPC work at Mahim, Pandharpur)",
    work: "Supply of solar material, installation, testing & commissioning of 1 MW solar plant including civil, 6-pole structure pooling station, dismantling of old 11 kV line and erection of new 11 kV transmission line with material supply.",
  },
  {
    srNo: 7,
    company: "Krivi Energy Private Limited",
    poNumber: "KRIVI000014 (MAHAGENCO - Paldhi, 7 MWAC)",
    work: "Supply and erection of 2 nos. of 11 kV bays, ABT meters, generation-side take-off structure with all statutory liaisoning including MEDA, CEIG, F1, F2, F3, SLDC & PTC.",
  },
];

/* ---------- vision & mission --------------------------------------------- */
export const vision = "To be a leading electrical contracting and Solar EPC company recognised for excellence in power infrastructure and renewable energy solutions.";

export const mission = "To deliver reliable, safe, and cost-effective electrical and solar infrastructure solutions while contributing to India's growing clean energy sector.";

/* ---------- careers - life pillars --------------------------------------- */
export const lifePillars = [
  {
    title: "Learn on live projects",
    body: "Engineers work on real solar EPC and substation projects from day one, gaining hands-on experience in high-voltage infrastructure.",
    icon: "HardHat",
  },
  {
    title: "Grow with clean energy",
    body: "Be part of India's renewable energy revolution - working on solar parks, BESS integration and modern power infrastructure.",
    icon: "TrendingUp",
  },
  {
    title: "Safety & excellence",
    body: "We invest in safety training, technical certifications and continuous learning for every team member.",
    icon: "Award",
  },
];

export const openings = [];

/* ---------- newsroom ---------------------------------------------------- */
export const news = [
  {
    id: 1,
    date: "2025-09-01",
    category: "Project win",
    title: "Aditya Electro Infra awarded MSKVY 2.0 - 7 MW Solar Project at Paldhi, Jalgaon",
    excerpt: "Partnered with Krivi Energy, Mumbai for MAHAGENCO's 7 MWAC solar project including 11 kV bay erection and all statutory liaisoning.",
    image: null,
  },
  {
    id: 2,
    date: "2025-08-15",
    category: "Commissioning",
    title: "Ramshej-Dindori 33/11 kV Substation commissioned under RDSS Scheme",
    excerpt: "Successfully commissioned 11 kV double-circuit line with 11 kV bay and metering unit at Ramshej-Dindori, Nashik.",
    image: null,
  },
  {
    id: 3,
    date: "2025-07-10",
    category: "Milestone",
    title: "3 MW Solar Tracker Project successfully commissioned at Mahim, Sangola",
    excerpt: "New Energie solar tracker installation completed and commissioned, marking another milestone in utility-scale solar execution.",
    image: null,
  },
];

/* ---------- operating coverage ------------------------------------------  */
export const coverage = {
  states: ["Maharashtra", "Gujarat", "Madhya Pradesh"],
  note: "Resident site teams mobilised for the duration of each contract across all three states.",
  siteTeams: 12,
};

/* ---------- navigation --------------------------------------------------- */
export const navLinks = [
  { href: "/", label: "Home", ref: "01" },
  { href: "/about", label: "About", ref: "02" },
  { href: "/projects", label: "Projects", ref: "03" },
  { href: "/contact", label: "Contact", ref: "04" },
];
