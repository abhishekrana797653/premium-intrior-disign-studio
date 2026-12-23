export interface AtelierService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
  image: string;
  alt: string;
}

export interface StackProject {
  id: string;
  index: string;
  title: string;
  location: string;
  typology: string;
  area: string;
  year: string;
  summary: string;
  narrative: string;
  credits: { role: string; name: string }[];
  highlights: string[];
  image: string;
  alt: string;
}

export interface MethodologyStep {
  index: string;
  phase: string;
  title: string;
  description: string;
  duration: string;
}

export interface Principal {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image: string;
  alt: string;
}

export interface MaterialSwatch {
  id: string;
  code: string;
  name: string;
  origin: string;
  finish: string;
  note: string;
  image: string;
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  project: string;
  city: string;
}

export interface JournalEntry {
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  date: string;
}

export const BRAND = {
  name: "interior design studio",
  monogram: "IDS",
  tagline: "Pure architectural clarity. Refined metallic permanence.",
  email: "atelier@interiordesignstudio.co",
  bookingEmail: "atelier@interiordesignstudio.co",
  phone: "+91 22 4890 1200",
  whatsappUrl:
    "https://wa.me/912248901200?text=Hello%20interior%20design%20studio%2C%20I%20would%20like%20to%20book%20a%20consultation.",
  instagramUrl: "https://instagram.com/interiordesignstudio",
  linkedinUrl: "https://linkedin.com/company/interiordesignstudio",
  cities: ["Mumbai", "New Delhi", "London", "Milan"],
  logoPath: "/images/logo-mark.png",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;

export const STUDIO_METRICS = [
  { target: 15, suffix: "+", value: "15+", label: "Years of Experience", note: "Since 2011" },
  { target: 120, suffix: "+", value: "120+", label: "Completed Spaces", note: "Global commissions" },
  { target: 18, suffix: "", value: "18", label: "Design Awards", note: "International jury honors" },
  { target: 4, suffix: "", value: "4", label: "Atelier Cities", note: "Mumbai · Delhi · London · Milan" },
] as const;

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: "spatial-architecture",
    index: "01",
    title: "Spatial Architecture",
    subtitle: "Structural volume, proportion & daylight mastery",
    description:
      "We re-engineer structural axes, vaulted apertures, and circulation planes so natural daylight shapes every surface with gallery precision.",
    deliverables: ["Architectural Planning", "Daylight Modeling", "Ceiling Geometry"],
    timeline: "8–16 Weeks",
    image: "/images/service-architecture.png",
    alt: "Symmetrical pure white arched corridor with recessed metallic gold light reveals",
  },
  {
    id: "private-residences",
    index: "02",
    title: "Private Residences",
    subtitle: "Bespoke penthouses, villas & collector homes",
    description:
      "Calm sanctuary living crafted on optical pure-white stone and lime plaster, balanced with hand-brushed metallic gold detailing that ages gracefully.",
    deliverables: ["Full Interior Architecture", "Kitchen & Bath Suites", "Art Curation"],
    timeline: "16–32 Weeks",
    image: "/images/service-residential.png",
    alt: "Minimalist pure white luxury residence salon featuring curved fireplace with metallic gold trim",
  },
  {
    id: "boutique-hospitality",
    index: "03",
    title: "Boutique Hospitality",
    subtitle: "Flagship clinics, private salons & luxury hotels",
    description:
      "Serene hospitality destinations choreographed from threshold to suite—elevating arrival rituals with luminous calm and tactile restraint.",
    deliverables: ["Lobby & Arrival Design", "Guest Suite Prototyping", "Lighting Choreography"],
    timeline: "20–40 Weeks",
    image: "/images/service-hospitality.png",
    alt: "Pure white Statuario marble boutique hotel reception desk with brushed metallic gold base",
  },
  {
    id: "bespoke-furnishings",
    index: "04",
    title: "Bespoke Furnishings",
    subtitle: "Numbered furniture editions & architectural brasswork",
    description:
      "Custom monolith tables, bouclé lounge forms, and CNC-milled satin brass lighting sculpted exclusively to anchor each commission.",
    deliverables: ["Custom Furniture CAD", "Brass Hardware Fabrication", "Textile Specification"],
    timeline: "6–14 Weeks",
    image: "/images/service-bespoke.png",
    alt: "Sculptural pure white bouclé armchair on brushed metallic gold legs centered in gallery alcove",
  },
];

export const STACK_PROJECTS: StackProject[] = [
  {
    id: "white-pavilion",
    index: "01",
    title: "The White Pavilion",
    location: "Malabar Hill, Mumbai",
    typology: "Private Residence",
    area: "8,400 sq. ft.",
    year: "2026",
    summary:
      "A double-height sanctuary carved in optical Statuario marble and pure lime plaster, punctuated by razor-thin brushed 24K gold brass reveals.",
    narrative:
      "Conceived as a tranquil gallery for living, every structural wall plane was realigned to draw cool coastal zenithal light straight across zero-threshold Italian Statuario floors. Custom satin-brass shadow gaps frame doorways without heavy architraves.",
    credits: [
      { role: "Interior Architecture", name: "interior design studio" },
      { role: "Lighting Choreography", name: "Atelier Lumina Milan" },
      { role: "Stone Quarry", name: "Carrara Statuario Block #418" },
    ],
    highlights: ["5600K Skylight Atrium", "Custom Brass Joinery", "Zero-Threshold Marble"],
    image: "/images/project-white-pavilion.png",
    alt: "The White Pavilion pure white living lounge with sculpted marble and brushed metallic gold coffee table",
  },
  {
    id: "penthouse-aurum",
    index: "02",
    title: "Penthouse Aurum",
    location: "Mayfair, London",
    typology: "Skyline Penthouse",
    area: "6,200 sq. ft.",
    year: "2025",
    summary:
      "Elevated dining choreography framed beneath a floating elliptical metallic gold halo chandelier—every reflection tuned for quiet daylight poise.",
    narrative:
      "Perched above Mayfair treetops, the dining salon centers on a monolithic honed oval table paired with crisp optical-white leather seating. An elliptical brass halo suspends seamlessly from the acoustic plaster coffer.",
    credits: [
      { role: "Interior Architecture", name: "interior design studio" },
      { role: "Bespoke Metalwork", name: "Fonderia Brera, Italy" },
      { role: "Acoustic Engineering", name: "QuietSpace London" },
    ],
    highlights: ["Honed Oval Monolith Table", "Elliptical Gold Halo", "Acoustic Plaster Coffer"],
    image: "/images/project-penthouse-aurum.png",
    alt: "Penthouse Aurum dining salon in pure white with suspended elliptical metallic gold chandelier",
  },
  {
    id: "maison-lumiere",
    index: "03",
    title: "Maison Lumière",
    location: "Brera District, Milan",
    typology: "Collector Suite",
    area: "4,900 sq. ft.",
    year: "2025",
    summary:
      "A restorative primary suite where fluted white architectural panels meet delicate metallic gold shadow lines and crisp Italian percale linens.",
    narrative:
      "Borrowed from the meditative quietude of Swiss private wellness sanctuaries, the master volume eliminates visual hardware in favor of hand-troweled mineral fluting, slim brushed-brass inlays, and floating monolithic nightstands.",
    credits: [
      { role: "Interior Architecture", name: "interior design studio" },
      { role: "Textiles & Linens", name: "Tessitura Como" },
      { role: "Mineral Plaster", name: "Calce Verona Artisans" },
    ],
    highlights: ["Fluted Acoustic Wall", "Floating Stone Nightstands", "Linear Brass Sconces"],
    image: "/images/project-maison-lumiere.png",
    alt: "Maison Lumière pure white primary bedroom sanctuary with fluted wall and metallic gold inlay channels",
  },
  {
    id: "gallery-residence",
    index: "04",
    title: "Gallery Residence",
    location: "Lutyens' Delhi",
    typology: "Architectural Villa",
    area: "11,500 sq. ft.",
    year: "2026",
    summary:
      "Anchored by a sweeping pure-white helical stair wrapped in a continuous mirror-satin metallic gold ribbon handrail under a zenithal oculus.",
    narrative:
      "The residence unfolds sequentially from a hushed limestone threshold into a soaring cylindrical atrium. Its centerpiece helical stair was poured in place and finished in zero-ivory lime plaster with a single continuous hand-welded brass ribbon.",
    credits: [
      { role: "Interior Architecture", name: "interior design studio" },
      { role: "Structural Engineering", name: "Vanguard Form Delhi" },
      { role: "Art Advisory", name: "Kala Contemporary" },
    ],
    highlights: ["Sculptural Helical Stair", "Continuous Brass Ribbon", "Museum-Grade Lighting"],
    image: "/images/project-gallery-residence.png",
    alt: "Gallery Residence pure white helical spiral staircase with continuous metallic gold handrail",
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    index: "01",
    phase: "Phase I",
    title: "Spatial Discovery",
    description:
      "Architectural survey, sun-path evaluation, lifestyle briefing, and precision baseline documentation—mirroring clinical diagnostic rigor.",
    duration: "Weeks 01–02",
  },
  {
    index: "02",
    phase: "Phase II",
    title: "Concept Choreography",
    description:
      "Proportion studies, optical white light testing, circulation narratives, and photoreal architectural perspectives tuned across day and night.",
    duration: "Weeks 03–06",
  },
  {
    index: "03",
    phase: "Phase III",
    title: "Material Curation",
    description:
      "Direct quarry selection of cool-veined Statuario marble, custom satin brass sheen calibration, and full-scale joinery mockups.",
    duration: "Weeks 07–14",
  },
  {
    index: "04",
    phase: "Phase IV",
    title: "Artisanal Handover",
    description:
      "White-glove site supervision, custom lighting scene programming, sculptural staging, and final archival photographic documentation.",
    duration: "Completion",
  },
];

export const PRINCIPALS: Principal[] = [
  {
    name: "Clara Vance",
    role: "Founding Creative Director",
    credentials: "M.Arch, AA School London · RIBA",
    bio: "Leads conceptual direction and spatial rhythm, balancing gallery-grade pure white purity with disciplined metallic craftsmanship.",
    image: "/images/principal-ananya.jpg",
    alt: "Monochrome editorial studio portrait of Clara Vance in a tailored architectural blazer",
  },
  {
    name: "Daniel Mercer",
    role: "Principal Architect",
    credentials: "M.Arch, Columbia GSAPP · AIA",
    bio: "Directs structural engineering, daylight apertures, and precision fabrication tolerances across private villas and flagship clinics.",
    image: "/images/principal-vikram.jpg",
    alt: "Monochrome editorial studio portrait of Daniel Mercer in a structured architectural jacket",
  },
  {
    name: "Elena Moreau",
    role: "Director of Materiality",
    credentials: "Politecnico di Milano · Furniture Guild",
    bio: "Curates stone quarries in Carrara, bespoke satin 24K gold finishes, and sculptural upholstery exclusively for studio commissions.",
    image: "/images/principal-elena.jpg",
    alt: "Monochrome editorial studio portrait of Elena Moreau on a pure white backdrop",
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: "statuario",
    code: "MAT—01",
    name: "Honed Statuario Marble",
    origin: "Carrara, Italy",
    finish: "Optical matte with silver-grey veining",
    note: "Selected block-by-block exclusively for cool pure-white luminance with zero yellow undertone.",
    image: "/images/material-statuario.png",
    alt: "Macro flat-lay of pure white Statuario marble slab inlaid with brushed metallic gold brass strip",
  },
  {
    id: "brass",
    code: "MAT—02",
    name: "Brushed 24K Architectural Brass",
    origin: "Atelier Foundry, Milan",
    finish: "Directional satin micro-grain",
    note: "Engineered with an invisible anti-tarnish lacquer capturing crisp champagne-to-bronze reflections.",
    image: "/images/material-brass.png",
    alt: "Macro architectural study of fluted satin brushed metallic gold brass bars on pure white",
  },
  {
    id: "plaster",
    code: "MAT—03",
    name: "Pure Optical Lime Plaster",
    origin: "Hand-troweled, Mumbai & Verona",
    finish: "Zero-ivory mineral matte",
    note: "Mineral breathable plaster calibrated specifically to neutral 5600K crisp architectural white.",
    image: "/images/material-plaster.png",
    alt: "Macro photograph of fluted pure white architectural lime plaster relief with metallic gold seam",
  },
  {
    id: "oak",
    code: "MAT—04",
    name: "Bleached Architectural Oak",
    origin: "FSC Certified, Denmark",
    finish: "Cool lime-washed linear grain",
    note: "Neutralized to remove amber cast so timber joins seamlessly with white marble and gold butterfly keys.",
    image: "/images/material-oak.png",
    alt: "Macro photo of cool bleached white oak slats joined by brushed metallic gold butterfly inlay",
  },
];

export const PRESS_PUBLICATIONS = [
  "ARCHITECTURAL DIGEST",
  "WALLPAPER*",
  "ELLE DECOR",
  "VOGUE LIVING",
  "DEZEEN",
  "FRAME MAGAZINE",
  "WORLD INTERIORS",
] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Walking into our residence feels like exhaling inside a private gallery. Pure light holds every corner, and every brass line was executed to the millimeter.",
    author: "R. & S. Singhania",
    project: "The White Pavilion",
    city: "Mumbai",
  },
  {
    quote:
      "They approach interior architecture with the precision of a Swiss laboratory and the poise of a couture house. Zero noise, zero compromise.",
    author: "Claire Deveraux",
    project: "Penthouse Aurum",
    city: "London",
  },
  {
    quote:
      "Most studios soften white into beige. interior design studio proved how luminous, calm, and unmistakably regal pure optical white with metallic gold truly feels.",
    author: "Dr. Kabir Deshmukh",
    project: "Maison Lumière & Private Clinic",
    city: "New Delhi",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GoogleReview {
  name: string;
  city: string;
  projectType: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does a complete residential interior project take?",
    answer:
      "A 1 BHK–3 BHK turnkey residence typically completes in 10–16 weeks from concept sign-off. Larger penthouses, villas, and commercial spaces range from 16–32 weeks depending on custom stone, brass, and joinery scope.",
  },
  {
    question: "Do you handle both residential and commercial interiors?",
    answer:
      "Yes. We design private homes, penthouses, and villas (1 BHK to 5+ BHK) as well as flagship offices, luxury clinics, boutique hotels, and showrooms across India and internationally.",
  },
  {
    question: "What is included in a turnkey consultation?",
    answer:
      "Space planning, 3D architectural visuals, lighting layout, material & quarry sourcing, custom furniture fabrication, full site supervision, and final styling—managed by one principal-led team.",
  },
  {
    question: "How do I book a consultation for my BHK or office?",
    answer:
      "Click the golden 'Book a Consultation' button, select your BHK / Commercial configuration, and enter your contact details. Your brief is sent straight to our studio email and our team replies within 24 hours.",
  },
  {
    question: "Can I supply my own reference photos for the design direction?",
    answer:
      "Absolutely. We build bespoke mood boards and spatial concepts around your lifestyle, architectural references, and preferred material palette.",
  },
  {
    question: "How do you maintain quality and timeline transparency?",
    answer:
      "Every commission follows four milestone phases with written BOQs, sample sign-offs under natural daylight, and weekly progress documentation before handover.",
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Rohan & Sneha Kulkarni",
    city: "Mumbai",
    projectType: "4 BHK Residence",
    rating: 5,
    timeAgo: "2 weeks ago",
    text: "Every room looks calm, balanced, and built to exact drawings. The marble veining and brushed brass details exceeded what we imagined—delivered right on the promised handover date.",
  },
  {
    name: "Dr. Meera Nair",
    city: "New Delhi",
    projectType: "Flagship Dermatology Clinic",
    rating: 5,
    timeAgo: "1 month ago",
    text: "Patients immediately notice how peaceful and spotless the clinic feels. The reception desk, lighting tone, and acoustic privacy transformed our entire brand experience.",
  },
  {
    name: "Aditya Sharma",
    city: "Mumbai",
    projectType: "3 BHK Turnkey Home",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Zero confusion, zero hidden surprises. From BHK layout planning to custom wardrobes and final chandelier install, the team stayed communicative every single week.",
  },
  {
    name: "Claire Deveraux",
    city: "London",
    projectType: "Penthouse Commission",
    rating: 5,
    timeAgo: "3 months ago",
    text: "Architectural discipline paired with true warmth. Their material samples and daylight checks ensured every surface looked refined morning through night.",
  },
  {
    name: "Karan & Priya Malhotra",
    city: "New Delhi",
    projectType: "Commercial Office Suite",
    rating: 5,
    timeAgo: "4 months ago",
    text: "Our executive office now feels like a quiet luxury lounge. Clients constantly compliment the stone finishes, concealed lighting, and clean proportions.",
  },
  {
    name: "Devika Rao",
    city: "Mumbai",
    projectType: "2 BHK Apartment",
    rating: 5,
    timeAgo: "5 months ago",
    text: "They maximized every inch of our 2 BHK without clutter. Storage is seamless, light flows effortlessly, and the gold hardware touches feel genuinely timeless.",
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    category: "Lighting",
    readTime: "4 min read",
    title: "Why Pure 5600K Optical White Transforms Spatial Calm",
    excerpt:
      "Comparing neutral daylight reflectance against warm ivory palettes inside contemporary residential galleries.",
    image: "/images/service-architecture.png",
    alt: "Pure white architectural arched corridor illuminated by cool neutral daylight",
    date: "November 2026",
  },
  {
    category: "Materiality",
    readTime: "5 min read",
    title: "The Discipline of Metallic Gold Without Excess",
    excerpt:
      "How directional satin brushing and 3mm shadow-gap brass reveals achieve timeless specular grace.",
    image: "/images/material-brass.png",
    alt: "Brushed metallic gold architectural fluted brass study on pure white",
    date: "October 2026",
  },
  {
    category: "Architecture",
    readTime: "6 min read",
    title: "Choreographing the Threshold: From Street to Sanctuary",
    excerpt:
      "Lessons borrowed from serene luxury dermatology sanctuaries applied to private residential arrival halls.",
    image: "/images/project-gallery-residence.png",
    alt: "Sculptural pure white spiral staircase with continuous metallic gold handrail",
    date: "September 2026",
  },
];
