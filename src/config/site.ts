/**
 * Single place to edit every piece of real-world data on this site.
 *
 * Anything left as an empty string is treated as "not provided yet": the
 * component hides the link or shows a neutral placeholder instead of
 * rendering a broken URL. Never fill these with invented values.
 */

import type { BrandSlug } from "@/components/ui/brand-icon";

export const profile = {
  name: "Afthal Ahmadh",
  title: "Software Developer",
  subtitle: "Mobile Apps, Web, Automation, CRM & WordPress",
  /** Shown as the current position badge in the intro grid. */
  currentRole: "Software Developer",
  /** One-line value proposition on the intro tile. */
  tagline: "I build apps, websites and automations that keep businesses moving.",
  /** Short overview under the tagline on the intro tile. */
  overview:
    "iOS apps in SwiftUI, Android apps in Flutter, websites and WordPress stores, plus the automations and CRM integrations that connect them.",
  photo: "/afthal-ahmadh.png",
  experienceYears: "4+",
};

export const contact = {
  email: "ahmatafthal@gmail.com",
  phone: "", // e.g. "+971 50 000 0000"
  whatsapp: "", // full wa.me URL, e.g. "https://wa.me/971500000000"
  linkedin: "https://www.linkedin.com/in/afthal-ahmadh",
  github: "https://github.com/afthalad",
  credly: "https://www.credly.com/users/afthal-ahmadh",
  cvUrl:
    "https://drive.google.com/uc?export=download&id=1txwKSisznD2JT6bZGifOdqAQ1O1w1bxm",
};

export type Experience = {
  role: string;
  company: string;
  /** Start month, "YYYY-MM". */
  start: string;
  /** End month, "YYYY-MM"; empty means the role is current. */
  end: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Developer",
    company: "Imara Software Solutions",
    start: "2023-05",
    end: "",
    points: [
      "Develop user-friendly native and cross-platform applications to meet client requirements.",
      "Build backends with Node.js and Laravel, and custom REST APIs for clients and third-party apps.",
      "Build Make.com and n8n automations and integrate HubSpot, Odoo and Monday.com.",
      "Automate web applications with Python, Selenium, bs4, Requests and lxml.",
      "Conduct lectures as a web development instructor at IMTS.",
      "Collaborate with co-developers using GitHub and AWS CodeCommit.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Imara Software Solutions",
    start: "2023-02",
    end: "2023-05",
    points: [
      "Created responsive, visually appealing interfaces with HTML, CSS and JavaScript.",
      "Implemented enterprise application platforms with React, AWS and MongoDB.",
      "Built scalable backends with Node, Express and the Laravel MVC framework.",
      "Implemented and integrated RESTful APIs.",
    ],
  },
  {
    role: "Freelance Developer",
    company: "Upwork.com, Freelancer.com",
    start: "2019-07",
    end: "2023-01",
    points: [
      "Built mobile apps and web apps for clients, from requirements to release.",
      "Built responsive, user-friendly websites with WordPress.",
      "Optimised site performance, security and search engine optimisation (SEO).",
      "Troubleshot and resolved technical issues and bugs on WordPress sites.",
    ],
  },
  {
    role: "Production Manager",
    company: "Reshma Motors (PVT) Ltd",
    start: "2022-01",
    end: "2022-06",
    points: [
      "Monitored production standards, including safety protocols and quality control.",
      "Assigned tasks and responsibilities to production team members.",
      "Managed inventory levels and coordinated with the materials management team.",
    ],
  },
];

export type Education = { title: string; detail: string };

export const education: Education[] = [
  { title: "Bachelor's degree", detail: "Online, starting 2027" },
  { title: "Diploma in Professional Web Development", detail: "IMTS" },
  {
    title: "Diploma in Computer Applications (DICA)",
    detail: "Refresh Metro Campus, Puttalam",
  },
  { title: "Microsoft Office Specialist (MOS)", detail: "Microsoft" },
  { title: "Make Academy, 9 badges", detail: "Credly" },
];

/** The only kinds of work this portfolio shows, in tab order. */
export const categories = [
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Web" },
  { id: "automation", label: "Automation" },
  { id: "crm", label: "CRM" },
  { id: "wordpress", label: "WordPress" },
] as const;

export type ProjectCategory = (typeof categories)[number]["id"];

export type ProjectLink = { label: string; url: string };

export type Project = {
  name: string;
  category: ProjectCategory;
  /** One line on what it is or where it is used. */
  useCase: string;
  /** "Live" when the scenario is running in production. */
  status?: string;
  /** A short paragraph for apps and websites. */
  description?: string;
  /** Problem / solution, used for automation and CRM work. */
  problem?: string;
  solution?: string;
  tools: string[];
  outcome?: string; // only fill when the result is verified
  /** Landscape screenshot in /public/projects (websites, scenarios). */
  image?: string;
  /** Portrait phone screens in /public/projects/apps, shown side by side. */
  screenshots?: string[];
  /** App icon shown beside the name. */
  icon?: string;
  /** Brand mark used as the card visual when there is no screenshot. */
  brand?: BrandSlug;
  /** Lettermark visual for platforms with no published brand mark. */
  letters?: string;
  /** Store listings, live sites, repositories. Empty = no links. */
  links: ProjectLink[];
};

const appStore = (url: string): ProjectLink => ({ label: "App Store", url });
const googlePlay = (url: string): ProjectLink => ({ label: "Google Play", url });
const site = (url: string): ProjectLink => ({ label: "Visit site", url });

/** Three phone screens per app, named <slug>-1.jpg … <slug>-3.jpg. */
const screens = (slug: string) =>
  [1, 2, 3].map((n) => `/projects/apps/${slug}-${n}.jpg`);

/**
 * Real projects only. App and website text is a short summary of the live
 * listing or site; images are its store screenshots or a capture of the site.
 * Automation and CRM scenarios are described from their Make.com screenshots —
 * no invented metrics and no client names.
 */
export const projects: Project[] = [
  // Mobile apps — SwiftUI (iOS)
  {
    name: "Pivot IRL",
    category: "mobile",
    useCase: "Digital-wellness app for cutting screen time",
    description:
      "Helps people break the doomscrolling habit, build healthier phone habits and spend more time offline.",
    tools: ["SwiftUI", "iOS"],
    icon: "/projects/apps/pivot-irl-icon.jpg",
    screenshots: screens("pivot-irl"),
    links: [appStore("https://apps.apple.com/us/app/pivot-irl/id6760004980")],
  },
  {
    name: "FocusBoat — Focus with friends",
    category: "mobile",
    useCase: "Focus sessions as calm sailing trips, alone or with a crew",
    description:
      "Distracting apps are paused through Screen Time while a session runs. Trips can be planned or scheduled, progress is tracked day by day, and friends focus together in crews.",
    tools: ["SwiftUI", "iOS", "Screen Time"],
    icon: "/projects/apps/focusboat-icon.jpg",
    screenshots: screens("focusboat"),
    links: [
      appStore(
        "https://apps.apple.com/sa/app/focusboat-focus-with-friends/id6776684964",
      ),
    ],
  },
  {
    name: "NoorHabit — Islamic Habits",
    category: "mobile",
    useCase: "A gentle habit tracker for daily Islamic practice",
    description:
      "Log each day honestly and keep momentum, with per-practice streaks and a clear weekly view instead of pressure to never break the chain.",
    tools: ["SwiftUI", "iOS"],
    icon: "/projects/apps/noorhabit-icon.jpg",
    screenshots: screens("noorhabit"),
    links: [
      appStore("https://apps.apple.com/us/app/noorhabit-islamic-habits/id6795562659"),
    ],
  },
  {
    name: "BidayaBook",
    category: "mobile",
    useCase: "Quran-learning app for the Bidaya book series",
    tools: ["SwiftUI", "iOS"],
    icon: "/projects/apps/bidayabook-icon.jpg",
    screenshots: screens("bidayabook"),
    links: [appStore("https://apps.apple.com/us/app/bidayabook/id994425502")],
  },
  // Mobile apps — Flutter
  {
    name: "Focus Boat — Pomodoro Timer",
    category: "mobile",
    useCase: "Pomodoro timer where every session sails your boat forward",
    description:
      "Customisable focus and break intervals, with progress shown as a boat travelling towards its destination.",
    tools: ["Flutter", "Android"],
    icon: "/projects/apps/focusboat-android-icon.png",
    screenshots: screens("focusboat-android"),
    links: [
      googlePlay(
        "https://play.google.com/store/apps/details?id=com.adacreations.focusboat",
      ),
    ],
  },
  {
    name: "Cryzer — AI Baby Cry Analyzer",
    category: "mobile",
    useCase: "AI that suggests what a baby's cry may mean",
    description:
      "Records and analyses a cry, then gives parents practical tips. Informational only, not medical advice.",
    tools: ["Flutter", "Android", "AI"],
    icon: "/projects/apps/cryzer-icon.png",
    screenshots: screens("cryzer"),
    links: [
      googlePlay(
        "https://play.google.com/store/apps/details?id=com.adacreations.cryzer",
      ),
    ],
  },
  {
    name: "Kicky — Baby Kick Counter",
    category: "mobile",
    useCase: "Kick counting for expecting mothers",
    description:
      "Start a session and tap once for each movement, keeping track of the baby's activity with privacy in mind.",
    tools: ["Flutter", "Android"],
    icon: "/projects/apps/kicky-icon.png",
    screenshots: screens("kicky"),
    links: [
      googlePlay("https://play.google.com/store/apps/details?id=com.adacreations.kicky"),
    ],
  },
  {
    name: "Past Papers — Sinhala & Tamil",
    category: "mobile",
    useCase: "Exam past papers for Sri Lankan students in one app",
    description:
      "Browse and open past papers in Sinhala and Tamil medium to prepare for exams.",
    tools: ["Flutter", "Android"],
    icon: "/projects/apps/pastpapers-icon.png",
    screenshots: screens("pastpapers"),
    links: [
      googlePlay("https://play.google.com/store/apps/details?id=com.afthal.pastpapers"),
    ],
  },
  {
    name: "Palos Islamic Center",
    category: "mobile",
    useCase: "Masjid community app for prayer times, programs and events",
    description:
      "Members see the prayer schedule, upcoming programs and events, get push notifications for announcements, and can donate or ask the imam.",
    tools: ["Flutter", "Laravel", "FCM"],
    icon: "/projects/apps/palos-islamic-center-icon.png",
    screenshots: screens("palos-islamic-center"),
    links: [
      googlePlay(
        "https://play.google.com/store/apps/details?id=com.starstechgroup.palosMasjid",
      ),
    ],
  },
  {
    name: "Masjid Furqaan",
    category: "mobile",
    useCase: "Masjid community app with daily salah and iqamah timings",
    description:
      "Daily and monthly prayer times, Friday khutbah details, services, donations and push notifications for announcements and events.",
    tools: ["Flutter", "Laravel", "FCM"],
    icon: "/projects/apps/masjid-furqaan-icon.png",
    screenshots: screens("masjid-furqaan"),
    links: [
      googlePlay(
        "https://play.google.com/store/apps/details?id=com.starstechgroup.furqaanMasjid",
      ),
    ],
  },

  // Web
  {
    name: "Puttalam Grounds",
    category: "web",
    useCase: "Futsal ground booking across Sri Lanka",
    description:
      "Lists available grounds with price, location and contact, lets players view details and book, and invites ground owners to join.",
    tools: ["Next.js", "React"],
    image: "/projects/sites/puttalam-grounds.jpg",
    links: [site("https://www.puttalamgrounds.xyz/")],
  },
  {
    name: "PivotIRL Website",
    category: "web",
    useCase: "Marketing site for the Pivot IRL app",
    description:
      "Landing page that explains the app, its use cases and features, and sends visitors to download it.",
    tools: ["WordPress", "Elementor"],
    image: "/projects/sites/pivotirl-web.jpg",
    links: [site("https://pivotirl.com/")],
  },

  // WordPress
  {
    name: "ClickReport",
    category: "wordpress",
    useCase: "Website for report-writing software for school psychologists",
    description:
      "Product site with free-trial sign-up, demo booking and a member login.",
    tools: ["WordPress"],
    image: "/projects/sites/clickreport.jpg",
    links: [site("https://schoolpsychclickreport.com/")],
  },
  {
    name: "Puttalam Municipal Council",
    category: "wordpress",
    useCase: "Official council website in English, Sinhala and Tamil",
    description:
      "Public services, notices, news, projects and emergency numbers for residents of Puttalam.",
    tools: ["WordPress", "Elementor", "Multilingual"],
    image: "/projects/sites/puttalam-mc.jpg",
    links: [site("https://puttalam.mc.gov.lk/")],
  },
  {
    name: "BidayaBook Website",
    category: "wordpress",
    useCase: "Store and learning hub for the Bidaya Quran books",
    description:
      "Shop links by region, courses, events, workshops and media for the Bidaya series.",
    tools: ["WordPress", "Elementor"],
    image: "/projects/sites/bidayabook-web.jpg",
    links: [site("https://bidayabook.com/")],
  },
  {
    name: "The Design Collective Store",
    category: "wordpress",
    useCase: "Online store for Sri Lankan and South Asian designer brands",
    description:
      "Fashion, accessories, kids, interiors and gifting from multiple brands, with multi-currency shopping.",
    tools: ["WordPress", "WooCommerce", "Elementor"],
    image: "/projects/sites/design-collective.jpg",
    links: [site("https://thedesigncollectivestore.com/")],
  },
  {
    name: "Max Precision Lab",
    category: "wordpress",
    useCase: "E-commerce for lab reagents and consumables",
    description:
      "Product catalogue and shop for a lab-supply company, with category search and English, French and Spanish versions.",
    tools: ["WordPress", "WooCommerce", "Multilingual"],
    image: "/projects/sites/max-precision-lab.jpg",
    links: [site("https://maxprecisionlab.com/")],
  },

  // CRM platforms
  {
    name: "Odoo Integration",
    category: "crm",
    useCase: "Odoo connected to the rest of the business",
    description:
      "Odoo wired into automation workflows so records sync with other tools without manual re-entry.",
    tools: ["Odoo", "Make.com", "n8n", "APIs"],
    brand: "odoo",
    links: [],
  },
  {
    name: "HubSpot CRM Workflows",
    category: "crm",
    useCase: "Leads, contacts and deals kept current in HubSpot",
    description:
      "Lead and deal workflows that create, match and update HubSpot records from outreach tools, forms and webhooks.",
    tools: ["HubSpot", "Make.com", "Webhooks"],
    brand: "hubspot",
    links: [],
  },
  {
    name: "Monday.com Integration",
    category: "crm",
    useCase: "Monday.com boards fed by automated workflows",
    description:
      "Monday.com integrated into automation scenarios so items and updates flow in from other business apps.",
    tools: ["Monday.com", "Make.com", "n8n"],
    brand: "monday",
    links: [],
  },

  // Automation and CRM scenarios
  {
    name: "HeyReach to HubSpot Deal",
    category: "crm",
    useCase: "LinkedIn outreach replies logged straight into the CRM pipeline",
    status: "",
    problem:
      "Replies coming from LinkedIn outreach live outside the CRM, so every interested lead has to be copied into HubSpot by hand and some are missed.",
    solution:
      "A custom webhook receives the reply, an iterator and text aggregator assemble the conversation, and OpenAI generates a lead title from it. The scenario then searches HubSpot for an existing deal, creates one when there is none, finds or creates the contact, associates the two, logs the reply as an email on the record and updates the contact.",
    tools: ["Make.com", "Webhooks", "OpenAI", "HubSpot CRM", "Iterator"],
    outcome: "",
    image: "/projects/heyreach-hubspot-deal.png",
    links: [],
  },
  {
    name: "SmartLead Lead to HubSpot Deal",
    category: "crm",
    useCase: "Cold-email replies turned into HubSpot deals automatically",
    status: "",
    problem:
      "Positive replies from the cold-email tool needed to become deals in HubSpot without sales staff re-keying contact and deal data.",
    solution:
      "A webhook receives the lead, variables are set for the deal title, and the scenario searches HubSpot for a matching deal before creating one. It then searches contacts, creates the association, iterates the message thread, writes it to the record as an email and updates the contact.",
    tools: ["Make.com", "Webhooks", "HubSpot CRM", "Iterator", "Data mapping"],
    outcome: "",
    image: "/projects/smartlead-hubspot-deal.png",
    links: [],
  },
  {
    name: "Remove Cancelled Member",
    category: "automation",
    useCase: "Paid Slack community access revoked the moment a plan is cancelled",
    status: "Live",
    problem:
      "Members who cancelled their subscription kept access to the paid Slack community until somebody removed them manually.",
    solution:
      "The scenario watches cancelled SamCart subscriptions, fetches the customer, and looks the member up in the Make data store. A router splits by product, removes the user from the matching Slack workspace and deletes the stored membership record.",
    tools: ["Make.com", "SamCart", "Slack", "Data store", "Router"],
    outcome: "",
    image: "/projects/remove-cancelled-member.png",
    links: [],
  },
  {
    name: "Send Slack Group Link — Multi-Product",
    category: "automation",
    useCase: "Community invites delivered automatically after each purchase",
    status: "Live",
    problem:
      "New buyers waited for someone to email them the Slack community invite, and the member list had to be maintained by hand.",
    solution:
      "A SamCart order trigger filters by product and pauses briefly for the order to settle, then pulls the customer record. A router picks the right path per product, sends the invite over email or Gmail, and adds or replaces the member record in the data store.",
    tools: ["Make.com", "SamCart", "Gmail", "Email", "Data store", "Router"],
    outcome: "",
    image: "/projects/send-slack-group-link-router.png",
    links: [],
  },
  {
    name: "Send Slack Group Link — Single Product",
    category: "automation",
    useCase: "The same invite flow for a single product line",
    status: "",
    problem:
      "One product needed the same onboarding email without the branching logic of the multi-product scenario.",
    solution:
      "A straight-line flow: watch SamCart orders, filter to the product, sleep while the order settles, fetch the customer, send the invite email, then add or replace the member record in the data store.",
    tools: ["Make.com", "SamCart", "Email", "Data store"],
    outcome: "",
    image: "/projects/send-slack-group-link.png",
    links: [],
  },
  {
    name: "Save Members to Data Store",
    category: "automation",
    useCase: "An always-current member list behind the other scenarios",
    status: "Live",
    problem:
      "The access and cancellation scenarios depend on knowing who is in the Slack workspace, which no single system held accurately.",
    solution:
      "A scheduled Slack trigger reads workspace users, each one is searched for in the data store, and a router splits by group so the matching record is created or updated. The result is the membership source of truth the other scenarios read from.",
    tools: ["Make.com", "Slack", "Data store", "Router", "Scheduling"],
    outcome: "",
    image: "/projects/save-members-to-datastore.png",
    links: [],
  },
];

export type Technology = {
  label: string;
  /** Official brand mark (see components/ui/brand-icon.tsx). */
  brand?: BrandSlug;
  /** Official app icon image in /public/brands, for brands with no vector mark. */
  logo?: string;
  /** Lettermark for services with no published mark. */
  letters?: string;
  /** Generic concepts get a neutral icon. */
  icon?: "api" | "webhook" | "hosting";
};

/** Technologies I use, grouped. Brand slugs come from brand-icon.tsx. */
export const technologies: { title: string; items: Technology[] }[] = [
  {
    title: "MOBILE & WEB",
    items: [
      { label: "SwiftUI", brand: "swift" },
      { label: "Flutter", brand: "flutter" },
      { label: "Dart", brand: "dart" },
      { label: "React", brand: "react" },
      { label: "Next.js", brand: "nextjs" },
      { label: "JavaScript", brand: "javascript" },
    ],
  },
  {
    title: "BACKEND & CLOUD",
    items: [
      { label: "Node.js", brand: "nodejs" },
      { label: "Express", brand: "express" },
      { label: "Laravel", brand: "laravel" },
      { label: "MongoDB", brand: "mongodb" },
      { label: "AWS", brand: "aws" },
      { label: "Python", brand: "python" },
    ],
  },
  {
    title: "WORDPRESS & INTEGRATION",
    items: [
      { label: "WordPress", brand: "wordpress" },
      { label: "WooCommerce", brand: "woocommerce" },
      { label: "Elementor", brand: "elementor" },
      { label: "REST APIs", icon: "api" },
      { label: "JSON", brand: "json" },
      { label: "Git", brand: "git" },
    ],
  },
  {
    title: "AUTOMATION",
    items: [
      { label: "Make.com", brand: "make" },
      { label: "n8n", brand: "n8n" },
      { label: "Zapier", brand: "zapier" },
      { label: "Selenium", brand: "selenium" },
      { label: "Webhooks", icon: "webhook" },
      { label: "Server hosting", icon: "hosting" },
    ],
  },
  {
    title: "CRM & BUSINESS APPS",
    items: [
      { label: "HubSpot", brand: "hubspot" },
      { label: "Odoo", brand: "odoo" },
      { label: "Monday.com", brand: "monday" },
      { label: "SamCart", brand: "samcart" },
      { label: "Smartlead", logo: "/brands/smartlead.png" },
      { label: "HeyReach", logo: "/brands/heyreach.png" },
    ],
  },
  {
    title: "MESSAGING & AI",
    items: [
      { label: "Slack", brand: "slack" },
      { label: "WhatsApp", brand: "whatsapp" },
      { label: "Gmail", brand: "gmail" },
      { label: "Discord", brand: "discord" },
      { label: "OpenAI", brand: "openai" },
      { label: "Gemini", brand: "gemini" },
    ],
  },
];

export const navItems = [
  { label: "Overview", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Technologies", href: "#technologies" },
  { label: "Contact", href: "#contact" },
];
