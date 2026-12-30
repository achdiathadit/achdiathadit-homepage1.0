/**
 * Case studies (/work/[slug]) and side projects.
 * Facts come from the 2027 resume and the LinkedIn profile; nothing here is
 * invented. Copy supports **bold** for key figures (see components/Text.tsx).
 */

import type { Link, Metric } from './resume';

export type CaseStudy = {
  slug: string;
  title: string;
  /** One line shown on the card and under the page title. */
  summary: string;
  company: string;
  client?: string;
  role: string;
  period: string;
  /** Short label for the kind of work, shown on the card. */
  kind: string;
  metrics: Metric[];
  context: string;
  problem: string;
  contribution: string[];
  approach: string[];
  impact: string[];
  stack: string[];
  /** Public links, e.g. app store pages, shown under the page title. */
  links?: Link[];
  /** Shown at the bottom of the page, e.g. a confidentiality note. */
  note?: string;
};

export type SideProject = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  source: string;
  live?: string;
  /** Label for the `live` link; defaults to "Live". */
  liveLabel?: string;
  /** Set to list the project on /cv; it also gets the full-width slot on the homepage. */
  cv?: { year: string; highlights: string[] };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'astra-property-quality',
    title: 'Astra Property Quality',
    summary:
      'Digitalising construction quality management for contractors, supervisors, and internal teams.',
    company: 'Astra Property',
    role: 'Frontend lead',
    period: '2024 — Present',
    kind: 'Product engineering',
    metrics: [
      { value: '64%', label: 'less administrative time per inspection' },
      { value: 'Rp1.98B', label: 'potential cost savings' },
      { value: '2.52', label: 'Net Quality Improvement ratio' },
      { value: '55 / 57', label: 'NPS / NES from users' },
    ],
    context:
      'Astra Property Quality is a construction quality management platform. Contractors, site supervisors, and internal stakeholders use it to run the quality side of a construction project: inspections, defect tracking, work permits, and monitoring. The mobile app is publicly available on Google Play and the App Store.',
    problem:
      'These workflows ran largely outside a shared system. Handling a single inspection took **102.5 minutes** of administrative work, and quality data was hard to follow across the people involved in a project.',
    contribution: [
      'Led frontend development of the platform and contributed to its product digitalisation.',
      'Owned the frontend architecture in **React and TypeScript**.',
      'Worked with product owners, QA, backend engineers, supervisors, contractors, and business stakeholders from delivery through rollout.',
    ],
    approach: [
      'Mapped each operational workflow (inspection, defect tracking, work permits, monitoring) to a product flow, so the app follows how work happens on site.',
      'Brought the field workflows to **Android and iOS with React Native**: a task inbox from work-permit requests to inspection checklists, work-permit submission and status tracking, and document approval with **digital signatures**.',
      'Built a library of **reusable components and a shared design system**, so new modules stay consistent and are faster to ship.',
      'Kept supervisors and contractors involved through delivery and rollout, not just at hand-off.',
    ],
    impact: [
      'Inspection handling time fell from **102.5 to 37 minutes**, about **64%** less administrative work per inspection.',
      'About **Rp1.98B in potential cost savings** and **Rp1.42B Net Quality Improvement**, an NQI ratio of **2.52**.',
      '**NPS 55** and **NES 57**, showing strong adoption and usability among field users.',
    ],
    stack: ['React', 'TypeScript', 'React Native', 'Redux', 'Material UI', 'Ant Design', 'Tailwind CSS', 'Jenkins', 'Figma'],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.astrapropertyquality' },
      { label: 'App Store', href: 'https://apps.apple.com/app/astra-property-quality/id6478941236' },
    ],
    note: 'Happy to walk through the product and its architecture in an interview.',
  },
  {
    slug: 'telkomsel-b2b-applications',
    title: 'Telkomsel B2B Applications',
    summary: 'Building and maintaining enterprise web applications used by Telkomsel’s corporate clients.',
    company: 'Dans Multi Pro',
    client: 'Telkomsel',
    role: 'Software engineer, frontend-focused full-stack',
    period: '2020 — 2022',
    kind: 'Enterprise applications',
    metrics: [
      { value: '1y 9m', label: 'building and maintaining the platform' },
      { value: 'Full-stack', label: 'React frontends and Node.js APIs' },
    ],
    context:
      'Telkomsel runs a set of internal B2B applications that serve its corporate clients. I worked on them through Dans Multi Pro, as part of an Agile team delivering against SRS documents and sprint backlogs.',
    problem:
      'B2B workflows are complex and the applications were in active use, so new features had to ship without hurting stability, performance, or usability for corporate clients.',
    contribution: [
      'Developed and enhanced web applications from SRS documents and Agile sprint backlogs.',
      'Built and integrated **RESTful APIs with Node.js** to support frontend features and application data flow.',
      'Worked with product owners and QA on system stability, performance, and usability.',
    ],
    approach: [
      'Built frontends in **React and TypeScript** with a focus on maintainability and reusable components.',
      'Integrated backend services and APIs to support multi-step B2B workflows.',
      'Used unit testing, debugging, and performance optimisation to keep releases stable.',
    ],
    impact: [
      'Delivered and maintained enterprise-grade systems used by Telkomsel’s corporate clients.',
      'Worked across frontend and backend, which gave me end-to-end ownership of features from API to UI.',
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'REST APIs', 'Redux'],
    note: 'Client work under NDA: screens are not shown publicly.',
  },
  {
    slug: 'toyota-strategy-deployment',
    title: 'Corporate Strategy Deployment',
    summary: 'Running Hoshin Kanri and PDCA across 22 divisions at Toyota Astra Motor.',
    company: 'Toyota Astra Motor',
    role: 'Corporate Strategy & PDCA Lead',
    period: '2013 — 2018',
    kind: 'Strategy',
    metrics: [
      { value: '22', label: 'divisions aligned' },
      { value: '35', label: 'corporate KPIs managed' },
      { value: '5 / 20', label: 'grand strategies / key initiatives' },
    ],
    context:
      'Toyota Astra Motor sets its direction through a corporate planning cycle and runs it with Hoshin Kanri and PDCA. I coordinated that cycle for the company, across 2 directorates, 6 subdirectorates, and 22 divisions.',
    problem:
      'Strategy only matters if it reaches execution. The challenge was keeping a clear line of sight from company-level priorities down to divisional action plans, and checking regularly whether they were working.',
    contribution: [
      'Coordinated the end-to-end corporate planning cycle, from medium- and long-term strategy to divisional alignment: vision and mission, business goals, strategic pillars, initiatives, milestones, and KPIs.',
      'Managed the Hoshin Kanri framework of **5 Grand Strategies, 20 Key Initiatives, and 35 corporate KPIs**.',
      'Worked directly with the **President Director, Vice President Director, and four Directors**.',
    ],
    approach: [
      'Translated strategic objectives into measurable execution priorities and KPIs for each division.',
      'Linked corporate KPIs to divisional action plans across **22 divisions**.',
      'Ran structured **Mid-Year and End-Year strategy reviews** so management could assess performance, find gaps, and set corrective actions through PDCA.',
    ],
    impact: [
      'A single, traceable line from company strategy to divisional execution, reviewed twice a year.',
      'This is where I learned to turn business goals into measurable outcomes, which shapes how I build products today.',
    ],
    stack: ['Hoshin Kanri', 'PDCA', 'KPI management', 'Executive communication'],
  },
];

export const sideProjects: SideProject[] = [
  {
    title: 'Athan + Prayer Times',
    description:
      'Free, open-source macOS desktop widget with prayer times and athan reminders for six cities in Greater Jakarta. Works fully offline and collects no data.',
    image: '/images/projects/athan-prayer-times.jpg',
    tags: ['Swift', 'SwiftUI', 'AppKit', 'macOS'],
    source: 'https://github.com/achdiathadit/athan-prayer-times-app',
    live: 'https://github.com/achdiathadit/athan-prayer-times-app/releases/latest',
    liveLabel: 'Download',
    cv: {
      year: '2026',
      highlights: [
        'Built and released a native macOS widget with prayer times, a menu bar countdown, and athan reminders for **six cities in Greater Jakarta**.',
        'Calculates times on-device, within **1 minute** of the official Kemenag schedule across **10,950 prayer times** in 2026. Works offline and collects no data.',
      ],
    },
  },
  {
    title: '7th Heaven NFT Marketplace',
    description: 'Cross-platform NFT marketplace showcase with listings, detail views, and a responsive UI.',
    image: '/images/projects/seventh-heaven.jpg',
    tags: ['React', 'React Native', 'Tailwind CSS'],
    source: 'https://github.com/achdiathadit/seventh-heaven-showcase',
    live: 'https://seventh-heaven-showcase.vercel.app/',
  },
  {
    title: 'Giggle',
    description: 'Search interface on the Google API with web and image results and pagination.',
    image: '/images/projects/giggle.jpg',
    tags: ['React', 'Tailwind CSS', 'Google API'],
    source: 'https://github.com/achdiathadit/giggle',
    live: 'https://search-giggle.netlify.app/',
  },
  {
    title: 'Stackbuy',
    description: 'MERN e-commerce app with product catalogue, cart, and order flow.',
    image: '/images/projects/stackbuy.jpg',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    source: 'https://github.com/achdiathadit/stackbuy',
  },
  {
    title: 'Octofinder',
    description: 'GitHub user search with debounced queries and profile detail views.',
    image: '/images/projects/octofinder.jpg',
    tags: ['React', 'GitHub API'],
    source: 'https://github.com/achdiathadit/octofinder',
    live: 'https://achdiathadit.github.io/octofinder/',
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
