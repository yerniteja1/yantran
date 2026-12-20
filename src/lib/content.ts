// Page content: business types, demos, packages, steps and FAQ.

export const CATEGORIES = [
  { key: "construction", label: "Builder & Construction" },
  { key: "product", label: "Product & Manufacturing" },
  { key: "sales", label: "Sales Team" },
  { key: "food", label: "Restaurant" },
  { key: "education", label: "School & Coaching" },
  { key: "health", label: "Clinic & Lab" },
  { key: "fitness", label: "Gym" },
  { key: "beauty", label: "Salon & Spa" },
  { key: "stay", label: "Hotel" },
  { key: "events", label: "Hall & Wedding" },
  { key: "realty", label: "Real Estate" },
  { key: "travel", label: "Travel" },
  { key: "pets", label: "Pet Shop" },
  { key: "auto", label: "Garage" },
  { key: "jobs", label: "Job Consultancy" },
] as const;

export type CategoryKey = (typeof CATEGORIES)[number]["key"];

export type Demo = {
  name: string;
  kind: string;
  category: CategoryKey;
  what: string;
  features: string[];
  img: string;
  href: string;
};

// Concept demos, not client work: each links to its live site.
export const DEMOS: Demo[] = [
  {
    name: "PLOT TO HOME",
    kind: "Construction Company",
    category: "construction",
    what: "Scroll to build a house in 3D, from empty plot to lights on. Then lift the roof and look inside.",
    features: ["3D house", "Cost estimate", "Site visit on WhatsApp"],
    img: "/images/work/plot-to-home.jpg",
    href: "https://yantran-plot-to-home.vercel.app",
  },
  {
    name: "AUREL",
    kind: "Product Brand",
    category: "product",
    what: "A watch that opens up in 3D as you scroll, part by part. The same idea works for machines and products.",
    features: ["3D product view", "Parts explained", "Choose a finish"],
    img: "/images/work/aurel.jpg",
    href: "https://aurel-three-sage.vercel.app",
  },
  {
    name: "YANTRAN CRM",
    kind: "Sales Team",
    category: "sales",
    what: "Leads, follow-ups and quotations in one place, with an AI assistant that tells you who to call today.",
    features: ["Lead pipeline", "Follow-up list", "AI assistant"],
    img: "/images/work/yantran-crm.jpg",
    href: "https://yantran-demo2-crm.vercel.app",
  },
  {
    name: "KORA",
    kind: "Restaurant",
    category: "food",
    what: "Full menu with prices, gallery, reviews and table booking.",
    features: ["Menu by category", "Table booking on WhatsApp", "Map & timings"],
    img: "/images/work/kora-restaurant.jpg",
    href: "https://kora.yerni.online",
  },
  {
    name: "SUVIDYA",
    kind: "School",
    category: "education",
    what: "Campus life, results wall and admission enquiries for parents.",
    features: ["Book a campus visit", "Results that count up", "Admission enquiry"],
    img: "/images/work/suvidya-school.jpg",
    href: "https://suvidya.yerni.online",
  },
  {
    name: "SMILECRAFT",
    kind: "Dental Clinic",
    category: "health",
    what: "Treatments with starting prices, doctor profiles and appointments.",
    features: ["Treatment price list", "Doctor profiles", "Appointment on WhatsApp"],
    img: "/images/work/smilecraft-dental.jpg",
    href: "https://smilecraft.yerni.online",
  },
  {
    name: "FORGE",
    kind: "Gym",
    category: "fitness",
    what: "Membership plans, trainers, class schedule and free trial booking.",
    features: ["Plan comparison", "Trainer profiles", "Free trial booking"],
    img: "/images/work/forge-gym.jpg",
    href: "https://forgegym.yerni.online",
  },
  {
    name: "GLOW",
    kind: "Salon",
    category: "beauty",
    what: "Services with prices, stylists, offers and appointment booking.",
    features: ["Service menu", "Offer banners", "Booking on WhatsApp"],
    img: "/images/work/glow-salon.jpg",
    href: "https://glowsalon.yerni.online",
  },
  {
    name: "PAWSOME",
    kind: "Pet Care & Shop",
    category: "pets",
    what: "Pet services, adoptable pets and a product shop with search.",
    features: ["Grooming bookings", "Mini shop", "Order on WhatsApp"],
    img: "/images/work/pawsome-pet.jpg",
    href: "https://pawsomepet.yerni.online",
  },
  {
    name: "NEXTSTEP",
    kind: "Coaching Academy",
    category: "education",
    what: "Courses, a batch finder, toppers and demo class booking.",
    features: ["Find your batch", "Toppers wall", "Demo class booking"],
    img: "/images/work/nextstep-academy.jpg",
    href: "https://nextstep.yerni.online",
  },
  {
    name: "SCHOOLOS",
    kind: "School Management",
    category: "education",
    what: "Attendance, marks, notices and parent views for running a school.",
    features: ["Live attendance", "Marks & reports", "Parent view"],
    img: "/images/work/schoolos.jpg",
    href: "https://schoolos.yerni.online",
  },
  {
    name: "LIFELINE",
    kind: "Diagnostics Lab",
    category: "health",
    what: "Searchable test list, health packages and home sample collection.",
    features: ["Test search", "Health packages", "Home collection booking"],
    img: "/images/work/lifeline-diagnostics.jpg",
    href: "https://lifeline.yerni.online",
  },
  {
    name: "THE BAY",
    kind: "Hotel",
    category: "stay",
    what: "Rooms with nightly rates, amenities, gallery and reservations.",
    features: ["Room showcase", "Amenities", "Reservation enquiry"],
    img: "/images/work/bay-hotel.jpg",
    href: "https://bayhotel.yerni.online",
  },
  {
    name: "VAIBHAV",
    kind: "Banquet Hall",
    category: "events",
    what: "Halls, packages with starting prices, gallery and a date planner.",
    features: ["Hall listings", "Package cards", "Event enquiry"],
    img: "/images/work/vaibhav-hall.jpg",
    href: "https://vaibhav.yerni.online",
  },
  {
    name: "IMPRESSIONS",
    kind: "Wedding Studio",
    category: "events",
    what: "Wedding services, portfolio gallery, budget slider and planning enquiry.",
    features: ["Portfolio gallery", "Budget slider", "Plan-my-wedding form"],
    img: "/images/work/wedding-event.jpg",
    href: "https://wedding.yerni.online",
  },
  {
    name: "NEST",
    kind: "Real Estate",
    category: "realty",
    what: "Property listings with prices, buy/rent filters and site visits.",
    features: ["Buy / rent filters", "Price sorting", "Site-visit booking"],
    img: "/images/work/nest-realty.jpg",
    href: "https://nestreality.yerni.online",
  },
  {
    name: "YATRI",
    kind: "Travel Agency",
    category: "travel",
    what: "Tour packages with prices, day-wise itineraries and trip planning.",
    features: ["Budget filters", "Day-wise itinerary", "Trip planning"],
    img: "/images/work/yatri-travel.jpg",
    href: "https://yatri.yerni.online",
  },
  {
    name: "TORQ",
    kind: "Auto Garage",
    category: "auto",
    what: "Services with prices, reviews, location and service booking.",
    features: ["Service price list", "Reviews", "Booking on WhatsApp"],
    img: "/images/work/torq-auto.jpg",
    href: "https://torq.yerni.online",
  },
  {
    name: "RIGHTJOB",
    kind: "Job Consultancy",
    category: "jobs",
    what: "Openings with salary ranges, candidate stories and applications.",
    features: ["Salary-first listings", "One-tap apply", "Candidate stories"],
    img: "/images/work/rightjob.jpg",
    href: "https://jobconsultancy.yerni.online",
  },
];

/** The demos the hero preview rotates through. */
export const HERO_DEMOS = ["PLOT TO HOME", "AUREL", "KORA", "GLOW", "SUVIDYA"];

export const FEATURES = [
  {
    icon: "smartphone",
    title: "Bookings on WhatsApp",
    desc: "Customers tap once and their booking or order lands in your WhatsApp, already filled in.",
  },
  {
    icon: "search",
    title: "Found on Google",
    desc: "Set up for Google search and Google Maps, so people nearby find you first.",
  },
  {
    icon: "monitor",
    title: "Fast on every phone",
    desc: "Opens quickly on any phone, even on slow mobile data, and looks right on every screen.",
  },
  {
    icon: "wrench",
    title: "You can update it",
    desc: "Change prices, photos and offers yourself, or send them to us and we update it.",
  },
] as const;

/** Problems we can take on for a factory. One per pilot. */
export const FACTORY_PROBLEMS = [
  {
    icon: "layers",
    question: "What did we make today, and how much was rejected?",
    answer: "Each shift enters output and rejections on a phone.",
  },
  {
    icon: "wrench",
    question: "Why did the machine stop?",
    answer: "Breakdowns are logged with the reason and the time lost.",
  },
  {
    icon: "search",
    question: "Where is this customer's order?",
    answer: "Every job shows its stage, from material to dispatch.",
  },
  {
    icon: "cart",
    question: "Why are we short of material again?",
    answer: "Receipts and issues are recorded as they happen.",
  },
] as const;

export type Package = {
  name: string;
  from: string;
  per?: string;
  blurb: string;
  items: string[];
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    name: "Starter",
    from: "15,000",
    blurb: "A clean site that puts your business online.",
    items: ["5–6 pages", "Works on every phone", "WhatsApp button", "Google Maps", "Contact form", "Basic Google setup"],
  },
  {
    name: "Business",
    from: "30,000",
    blurb: "Everything in Starter, plus bookings and reviews.",
    items: ["Booking or enquiry system", "Photo gallery", "Reviews section", "Google Business profile", "Visitor analytics", "Search optimisation"],
    featured: true,
  },
  {
    name: "Growth",
    from: "60,000",
    blurb: "Everything in Business, plus payments and a dashboard.",
    items: ["Online payments (UPI, cards)", "Customer accounts", "Admin dashboard", "Order & booking management", "Email / SMS alerts"],
  },
];

export const MAINTENANCE = {
  from: "2,000",
  items: ["Hosting", "Content updates", "Monthly Google report", "Uptime checks", "Fixes"],
};

export const STEPS = [
  { day: "Day 1", title: "Talk on WhatsApp", desc: "Tell us about your business. We pick the right demo as a starting point and agree the price." },
  { day: "Day 3–5", title: "See your site", desc: "We fill it with your name, photos, prices and timings. You check it on your phone and ask for changes." },
  { day: "About a week", title: "Go live", desc: "We connect your domain and Google listing. Your customers can find you and book." },
] as const;

export const FAQ = [
  {
    q: "Do I need to know anything technical?",
    a: "No. Send us your photos, prices and details on WhatsApp. We handle the rest, from domain to Google setup.",
  },
  {
    q: "Who owns the website and the domain?",
    a: "You do. Your domain, photos and content belong to your business.",
  },
  {
    q: "Can the website be in Telugu?",
    a: "Yes. We can write your site in English, Telugu or both.",
  },
  {
    q: "What does it cost after launch?",
    a: "Hosting and small updates are covered by the maintenance plan, from ₹2,000 a month. Bigger new features are quoted before we start.",
  },
  {
    q: "Are the demos real businesses?",
    a: "No. They are concept demos we built to show what your site can look like. Yours will carry your own name, photos and prices.",
  },
] as const;
