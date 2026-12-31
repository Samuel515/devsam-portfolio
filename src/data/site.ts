// Site content. Components only handle layout.

export const person = {
  name: "Samuel Ogbodo",
  shortName: "Samuel",
  role: "Fullstack Software Engineer",
  title: "Co-Founder & CTO, VerityWave Innovations",
  location: "Nigeria",
  timezone: "Africa/Lagos",
  url: "https://devsamc.xyz",
  email: "samuel@devsamc.xyz",
  linkedin: "https://linkedin.com/in/samuel-ogbodo",
  github: "https://github.com/samuel515",
};

export const hero = {
  eyebrow: "Fullstack engineer · Co-founder & CTO",
  headline: ["I build software", "people can trust."],
  intro:
    "I design and ship products end to end, from the interface down to the infrastructure. Right now I lead engineering at VerityWave.",
};

export type Project = {
  slug: string;
  name: string;
  url: string;
  urlLabel: string;
  image: string;
  role: string;
  period?: string;
  /** One line for the home page. The rest shows on /work/. */
  short: string;
  summary: string;
  highlights: string[];
  stack: string[];
  extraLink?: { label: string; url: string };
};

export const products: Project[] = [
  {
    slug: "veritywave",
    name: "VerityWave",
    url: "https://veritywave.com",
    urlLabel: "veritywave.com",
    image: "/projects/veritywave.webp",
    role: "Co-Founder & CTO",
    period: "2025 – Present",
    short: "Detects AI-generated text, images, video, voice and code.",
    summary:
      "A multi-modal platform that detects AI-generated and manipulated content across text, images, video, voice and code.",
    highlights: [
      "Designed the detection architecture: modality-specific models on GPU cloud, coordinated by an agent-based orchestration layer.",
      "Built the serving layer with FastAPI, Redis and Celery for queued, scalable inference.",
      "Built the public site with server-side rendering, SEO and Core Web Vitals work, deployed across AWS Amplify and Cloudflare.",
    ],
    stack: ["FastAPI", "Redis", "Celery", "TanStack Start", "GSAP", "Cloudflare"],
  },
  {
    slug: "veripay",
    name: "VeriPay",
    url: "https://useveripay.com",
    urlLabel: "useveripay.com",
    // Images are cached for a week. Raise ?v= when the screenshot changes.
    image: "/projects/veripay.webp?v=2",
    role: "Fullstack engineer",
    period: "Launching soon",
    short: "A money app for Nigeria that you use by typing or speaking.",
    summary:
      "A conversational money app for Nigeria, launching soon. Send money, pay bills and buy airtime by typing or speaking in English, Pidgin, Hausa, Yoruba or Igbo.",
    highlights: [
      "Split the system so an AI agent understands intent while a deterministic, non-AI state machine handles anything that moves money.",
      "NestJS monorepo with identity, gateway and orchestrator services, a risk engine, bulk transfers and crypto deposits.",
      "Recipient names are verified with the bank before every transfer, and anyone can check a receipt online without logging in.",
    ],
    stack: ["NestJS", "TypeScript", "Prisma", "Redis", "BullMQ", "WhatsApp API", "Next.js"],
    extraLink: { label: "Receipt checker", url: "https://useveripay.com/verify" },
  },
  {
    slug: "alidu",
    name: "ALIDU",
    url: "https://alidu.veritywave.com",
    urlLabel: "alidu.veritywave.com",
    image: "/projects/alidu.webp",
    role: "Lead engineer",
    short: "Plagiarism checks, secure exams and live classes for universities.",
    summary:
      "An academic platform for universities that puts integrity and learning in one place.",
    highlights: [
      "Plagiarism and AI-content scanning for submitted work.",
      "Invigilated computer-based tests with facial verification, plus live video classrooms.",
      "Role-based portals for students, lecturers and administrators, with an e-library and timetables.",
    ],
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL"],
  },
  {
    slug: "nexusbotix",
    name: "Nexus Botix",
    url: "https://nexusbotix.io",
    urlLabel: "nexusbotix.io",
    image: "/projects/nexusbotix.webp",
    role: "Frontend Lead",
    short: "An AI chat widget for websites, with a web app for teams.",
    summary:
      "An embeddable AI chat widget that answers, engages and converts, with a companion web app for teams.",
    highlights: [
      "Maintain the widget and web app, including WhatsApp onboarding and team management.",
      "Led a backend API migration and fixed session handling and CORS across environments.",
      "Built theming that holds across light and dark mode, including dynamically created elements, and tuned mobile scroll behaviour.",
    ],
    stack: ["NestJS", "Firestore", "BullMQ", "React", "Vite", "Tailwind CSS"],
  },
];

export const clientWork: Project[] = [
  {
    slug: "eurovic",
    name: "Eurovic Engineering",
    url: "https://eurovic.devsamc.xyz",
    urlLabel: "eurovic.devsamc.xyz",
    image: "/projects/eurovic.webp",
    role: "Design & development",
    short: "Solar and electrical engineering, Lagos",
    summary:
      "Marketing site for an electrical and solar engineering firm in Lagos, with an interactive 3D hero and a solar estimate tool.",
    highlights: [
      "One SEO landing page per service, each with FAQ structured data.",
      "Deployed to Cloudflare Workers through OpenNext.",
    ],
    stack: ["Next.js 16", "React 19", "Three.js", "Framer Motion", "Cloudflare Workers"],
  },
  {
    slug: "ikennaconsult",
    name: "Ikenna Consult",
    url: "https://ikennaconsult.com",
    urlLabel: "ikennaconsult.com",
    image: "/projects/ikennaconsult.webp",
    role: "Design & development",
    short: "Accounting and tax, Lagos",
    summary:
      "Website for an accounting, tax, audit and advisory practice in Lagos.",
    highlights: [
      "Every page is statically generated. The only server code is the contact form.",
      "Ships to Vercel or Cloudflare Workers from the same branch.",
    ],
    stack: ["Next.js", "TypeScript", "Server Actions", "Cloudflare"],
  },
  {
    slug: "stephenogbodo",
    name: "Stephen Ogbodo, MPH",
    url: "https://stephenogbodo.com",
    urlLabel: "stephenogbodo.com",
    image: "/projects/stephenogbodo.webp",
    role: "Design & development",
    short: "Academic portfolio, McGill University",
    summary:
      "Academic portfolio for a pharmacoepidemiologist and PhD candidate at McGill University.",
    highlights: [
      "Every page is server-rendered and prerendered at build time.",
      "Structured data, per-page Open Graph tags, a generated sitemap and a remembered light/dark theme.",
    ],
    stack: ["TanStack Start", "React 19", "Tailwind CSS v4"],
  },
];

export type Game = {
  slug: string;
  name: string;
  /** Google Play package name. */
  package: string;
  /** Set to true once the game is public on Google Play. The card then links to it. */
  live: boolean;
  summary: string;
  detail: string;
};

export const playUrl = (g: Game) => `https://play.google.com/store/apps/details?id=${g.package}`;

/** The first two get the large cards on /work/. */
export const games: Game[] = [
  {
    slug: "elbows-out",
    name: "Elbows Out",
    package: "xyz.devsamc.elbowsout",
    live: false,
    summary: "Sixteen quick games for two, three or four people on one phone.",
    detail: "Everyone takes a corner and uses one finger. The computer can play any empty corner.",
  },
  {
    slug: "brickadoo",
    name: "Brickadoo",
    package: "xyz.devsamc.brickadoo",
    live: false,
    summary: "The little brick handheld is back, with twenty games on one tiny screen.",
    detail: "Every game has ten speeds and ten levels. Close the app halfway and carry on later.",
  },
  {
    slug: "dont-break-prod",
    name: "Don't Break Prod",
    package: "xyz.devsamc.dontbreakprod",
    live: false,
    summary: "Review pull requests from AI teammates. Approve the good, catch the bug.",
    detail: "Real bugs in JavaScript, TypeScript, Python, React and SQL.",
  },
  {
    slug: "bigger-half",
    name: "Bigger Half",
    package: "xyz.devsamc.biggerhalf",
    live: false,
    summary: "Swipe once to cut the food in half, and keep Bo and Dot happy.",
    detail: "Every food is cut exactly where you swipe, and both sides are measured.",
  },
  {
    slug: "room-for-one-more",
    name: "Room for One More",
    package: "xyz.devsamc.roomforonemore",
    live: false,
    summary: "Gus is late and the bus is full. Turn him, slide him, squeeze him in.",
    detail: "Every crowd is new, and there's always a gap that fits.",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "Next.js", "TanStack", "Astro", "Tailwind CSS", "GSAP", "Three.js"] },
  { group: "Backend", items: ["Node.js", "NestJS", "FastAPI", "Deno", "Supabase", "PostgreSQL", "Redis", "BullMQ", "Celery"] },
  { group: "Infrastructure", items: ["Cloudflare (DNS, Pages, Workers)", "AWS Amplify", "Docker", "GitLab CI"] },
  { group: "Craft", items: ["UI/UX & design systems", "API design", "SEO & Core Web Vitals", "Security fundamentals"] },
];

export const experience = [
  {
    role: "Co-Founder & CTO",
    org: "VerityWave",
    period: "2025 – Present",
  },
  {
    role: "Frontend Lead",
    org: "Nexus Botix · Part-time",
    period: "Sep 2024 – Present",
  },
  {
    role: "Web Developer Intern",
    org: "Endgame, Abuja",
    period: "Apr 2024 – Sep 2024",
  },
];

export const education = [
  { title: "BSc Computer Science", org: "Renaissance University, Enugu", period: "2025" },
  { title: "Networking Basics", org: "Cisco", period: "" },
  { title: "Cybersecurity", org: "Cisco", period: "" },
];

// /work-with-me/. Starting prices, NGN.
export const hire = {
  email: "samuel@devsamc.xyz",
  whatsapp: "2347045790953", // wa.me format
  whatsappLabel: "+234 704 579 0953",
  headline: "Websites and software that win you customers.",
  intro:
    "I design, build and launch fast, search-friendly websites and web apps for businesses, and I look after them afterwards. You deal with the engineer doing the work, from the first call to launch day.",
  services: [
    {
      name: "Business website",
      price: "₦250,000",
      time: "About 1 week",
      summary: "A professional site that shows up on Google and turns visitors into calls and WhatsApp messages.",
      includes: ["Up to 5 pages, designed for phones first", "Contact form and WhatsApp button", "Google search and Google Business setup", "Fast loading and secure hosting setup"],
    },
    {
      name: "Online store",
      price: "₦450,000",
      time: "1–2 weeks",
      summary: "Sell online with a catalogue, cart and checkout your customers can pay through.",
      includes: ["Products, categories and stock", "Paystack or Flutterwave payments", "Order alerts by email or WhatsApp", "An easy admin to manage it all"],
    },
    {
      name: "Bookings and payments",
      price: "₦350,000",
      time: "1–2 weeks",
      summary: "Let clients book appointments, rooms or sessions and pay a deposit online.",
      includes: ["Calendar with available times", "Online deposits or full payment", "Automatic reminders", "Built for clinics, salons, hotels and consultants"],
    },
    {
      name: "Web app or portal",
      price: "₦800,000",
      time: "Quoted per project",
      summary: "Custom software for how your organisation works: school portals, dashboards, inventory and staff tools.",
      includes: ["Logins and roles for staff, students or customers", "Reports and dashboards", "Secure database and backups", "Built to grow with you"],
    },
    {
      name: "WhatsApp and automation",
      price: "₦500,000",
      time: "1–3 weeks",
      summary: "Take orders, answer questions and send reminders automatically, including with AI chat.",
      includes: ["WhatsApp ordering and support flows", "AI assistant trained on your business", "Connects to your website and payments", "From an engineer on VeriPay and Nexus Botix"],
    },
    {
      name: "Hosting and care",
      price: "₦100,000 / year",
      time: "Ongoing",
      summary: "I keep your site online, secure and up to date, so you never have to think about it.",
      includes: ["Hosting, SSL and domain management", "Updates and security fixes", "Small text and image changes", "Fast help when something breaks"],
    },
  ],
  agencies:
    "Agencies and studios: I also build white-label, under your brand. You keep the client relationship; I deliver production-ready Astro, React or Next.js on time.",
  process: [
    { title: "Talk", body: "Tell me what you need on WhatsApp or email. I reply within a day with a clear quote and timeline." },
    { title: "Start", body: "A 50% deposit books your slot. You send your logo, text and photos, or I help you write them." },
    { title: "Review", body: "You get a private preview link as it comes together, with two rounds of changes included." },
    { title: "Launch", body: "The balance is due at launch. I put it live, connect your domain and show you how everything works." },
  ],
  faqs: [
    { q: "How long does a website take?", a: "Most business websites are ready in 5 to 10 working days once I have your content. Larger stores and web apps get a timeline with the quote." },
    { q: "How do I pay?", a: "By bank transfer: 50% to start and 50% at launch. Larger projects can be split into milestones." },
    { q: "Do I need to buy hosting or a domain?", a: "No. I can register the domain and host the site for you under Hosting and care, or set everything up on your own accounts." },
    { q: "I'm outside Nigeria. Can we work together?", a: "Yes. I work with clients anywhere and quote in US dollars, British pounds or euros." },
    { q: "Can you fix or redesign my existing site?", a: "Yes. Send me the link and what's bothering you, and I'll tell you honestly whether a fix or a rebuild makes more sense." },
  ],
};

// DevSamC Studio (/studio/): fixed-price fixes and launches for apps built with AI app builders.
// Prices are in US dollars and match the packages sold on freelance platforms.
export const studio = {
  name: "DevSamC Studio",
  email: "samuel@devsamc.xyz",
  emailSubject: "Fix and launch check",
  emailBody: "App link:\nBuilt with (Lovable, Bolt, Replit, Cursor or other):\nWhat's going wrong, or what has to work before launch:\n",
  headline: "Your AI-built app, fixed and launched.",
  intro:
    "Built your app with Lovable, Bolt, Replit or Cursor, and now it's stuck? I find what's broken or unsafe, fix it, and get it ready for real users. You deal with the engineer doing the work.",
  builders: ["Lovable", "Bolt", "Replit", "Cursor", "Supabase"],
  packages: [
    {
      name: "Fix and launch check",
      price: "$149",
      from: false,
      unit: "",
      time: "48 hours",
      summary: "A human review of what's broken or unsafe, ending with a ranked fix list and a fixed quote.",
      includes: [
        "Data access, secret keys, login, payments and deployment",
        "Automated scans first, then a human review",
        "Every problem ranked from critical to low",
        "A fixed price for each fix",
      ],
      excludes: "The fixes, a formal pentest or a compliance audit",
      start: true,
    },
    {
      name: "Fix",
      price: "$300",
      from: true,
      unit: "",
      time: "3–5 days",
      summary: "One agreed problem fixed and tested, such as login, data access rules or payments.",
      includes: ["One agreed problem, fixed and tested", "A short write-up of what was wrong and what changed", "The same invite-only access as the check"],
      excludes: "New features, and other problems found on the way, which are quoted separately",
      start: false,
    },
    {
      name: "Stabilize and launch",
      price: "$1,200",
      from: false,
      unit: "",
      time: "7–10 days",
      summary: "Everything from the check fixed, then live on your own domain with alerts and backups.",
      includes: ["Every fix from the check", "Error alerts and an uptime check", "Backups, with one test restore", "Your own domain and a production deploy", "A handover call"],
      excludes: "Redesigns, new features and ongoing support",
      start: false,
    },
    {
      name: "Care plan",
      price: "$99",
      from: false,
      unit: "/ month",
      time: "Monthly",
      summary: "Your app watched and kept up to date after launch.",
      includes: ["Uptime alerts", "A monthly re-check", "Dependency updates", "Up to 2 hours of small fixes"],
      excludes: "Larger changes, which are quoted",
      start: false,
    },
  ],
  checks: [
    { title: "Broken features", items: ["Errors, blank screens and buttons that do nothing", "Flows that work in the preview but fail live"] },
    { title: "Data access", items: ["Row level security on every table", "Users see and change only their own data", "Private files stay private"] },
    { title: "Keys and secrets", items: ["No secret keys in browser code", "Any leaked keys found and rotated"] },
    { title: "Login", items: ["Sign-up can't make anyone an admin", "Email confirmation, password reset and redirects work on your domain"] },
    { title: "Payments and backend", items: ["Payment webhooks verify their signatures", "Prices are set on the server", "Spending caps on paid APIs such as AI and email"] },
    { title: "Launch", items: ["Your own domain with HTTPS", "Error alerts, an uptime check and backups"] },
  ],
  process: [
    { title: "Tell me what's wrong", body: "Email your app's link, the tool that built it and what has to work before launch. I reply within a day." },
    { title: "Invite me", body: "Invite me to your Lovable project, or to your GitHub repo and Supabase project. I never ask for your password." },
    { title: "Check and quote", body: "Within 48 hours you get a ranked list of what's broken or unsafe, with a fixed price for each fix." },
    { title: "Fix and launch", body: "I fix what you approve, test it and explain each change. When we're done, you remove my access." },
  ],
  faqs: [
    {
      q: "Which apps do you work on?",
      a: "Apps built with Lovable, Bolt, Replit or Cursor, especially React and TypeScript apps on Supabase. If yours is built another way, send the link and I'll tell you honestly whether I'm the right fit.",
    },
    {
      q: "My app builder already scans for security problems. Why pay for a check?",
      a: "Automated scans catch common problems, and I run them too. They can't replace a human review of how your app behaves for real users: who can see which data, what breaks on your own domain, and what a scan didn't think to test.",
    },
    {
      q: "Do you need my password?",
      a: "No. You invite me to the Lovable project, or to the GitHub repo and Supabase project, with the least access that works. When the job ends, you remove my access and rotate any keys I saw. I only test what you hire me for.",
    },
    {
      q: "Can you guarantee my app is secure?",
      a: "No one honestly can. A review lowers your risk, but it can't find every problem. You get a clear record of what I found, what I fixed and what's left.",
    },
    {
      q: "How do I pay?",
      a: "Prices are in US dollars. You pay 50% before work starts and 50% on delivery, by Payoneer or bank transfer. If you found me on a freelance platform, you pay through that platform instead.",
    },
    {
      q: "Do you use AI tools on my code?",
      a: "Yes. I use AI-assisted coding tools and keep your secrets and personal data out of them. I review and test every change myself.",
    },
    {
      q: "What happens after delivery?",
      a: "For 7 days after delivery, I fix any fault in my own work at no charge. After that, the Care plan keeps your app watched and up to date for $99 a month.",
    },
    {
      q: "Where are you, and when do you work?",
      a: "In Lagos, Nigeria, on West Africa Time (UTC+1). My hours overlap the UK working day and the US East Coast morning.",
    },
  ],
};

export const contact = {
  heading: "Let's build something worth trusting.",
  body: "I'm open to full-time roles, contract work and collaborations.",
};

export const toolsRepo = "https://github.com/Samuel515/devsam-tools";

/** The free browser tools, built from the devsam-tools repo. */
export const toolsSite = "https://devsamtools.com";
