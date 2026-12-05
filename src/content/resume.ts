/**
 * Single source of truth for the portfolio (and, in phase 3, the /cv page and PDF).
 * Sources: "Resume 2027 - Achdiat Hadit Camil.pdf" and the LinkedIn profile (Dec 2026).
 *
 * Copy supports **bold** for key figures. Any string that starts with "[TODO]"
 * is a placeholder and is rendered with a highlighted dashed outline.
 */

export type Link = { label: string; href: string };

export type Metric = { value: string; label: string };

export type Role = {
  company: string;
  title: string;
  period: string;
  summary?: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = { name: string; items: string[] };

export type Education = { school: string; degree: string; notes?: string[] };

export type Credential = { name: string; issuer: string; year: string };

export type Language = { name: string; level: string };

export const resume = {
  name: 'Achdiat Hadit Camil',
  role: 'Software Engineer · Strategy & Digital Transformation',
  tagline:
    'I turn business and operational problems into scalable digital products, combining six years of hands-on software engineering with a corporate strategy background at Toyota Astra Motor.',
  intro:
    'I have 11+ years of combined experience across software engineering, corporate strategy, performance management, and digital transformation. As a software engineer I build web and mobile products with React, TypeScript, React Native, and Node.js. Before that, I ran strategy deployment and PDCA at Toyota Astra Motor. That mix lets me keep engineering teams, business stakeholders, and management aligned on what a product needs to achieve.',
  availability: 'Open to full-time roles and relocation',
  location: 'Jakarta, Indonesia',
  email: 'achdiat.dev@gmail.com',
  /** Printable CV page generated from this file (see app/cv/page.tsx). Set to null to hide the button. */
  cvUrl: '/cv' as string | null,
  socials: [
    { label: 'GitHub', href: 'https://github.com/achdiathadit' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/achdiat-hadit/' },
  ] satisfies Link[],

  metrics: [
    { value: '11+', label: 'years across engineering and strategy' },
    { value: '64%', label: 'less time per site inspection' },
    { value: 'Rp1.98B', label: 'potential cost savings delivered' },
    { value: '55', label: 'NPS from contractors and supervisors' },
  ] satisfies Metric[],

  experience: [
    {
      company: 'Astra Property',
      title: 'Software Engineer',
      period: 'Sep 2022 — Present',
      summary:
        'Frontend lead for Astra Property Quality, a construction quality management platform used by contractors, supervisors, and internal stakeholders.',
      highlights: [
        'Reduced inspection handling time from **102.5 to 37 minutes** per inspection, improving administrative efficiency by about **64%**.',
        'Generated about **Rp1.98B in potential cost savings** and **Rp1.42B Net Quality Improvement**, with an NQI ratio of **2.52**.',
        'Achieved **NPS 55** and **NES 57**, reflecting strong user adoption and usability.',
        'Designed the frontend architecture in **React and TypeScript**, including reusable components and a shared design system.',
        'Turned operational workflows (inspection, defect tracking, work permits, monitoring) into digital product experiences, working with product owners, QA, backend engineers, and field users through delivery and rollout.',
      ],
      stack: ['React', 'TypeScript', 'React Native', 'Redux', 'Material UI', 'Ant Design', 'Tailwind CSS', 'Jenkins', 'Figma'],
    },
    {
      company: 'Dans Multi Pro',
      title: 'Software Engineer',
      period: 'Dec 2020 — Aug 2022',
      summary:
        'Full-stack development, frontend-focused, of Telkomsel B2B internal applications used by corporate clients.',
      highlights: [
        'Developed production web applications in **React and TypeScript** with a focus on maintainability, reusability, and performance.',
        'Built and integrated **RESTful APIs with Node.js** to support frontend features and application data flow.',
        'Translated business requirements into intuitive interfaces together with product and engineering stakeholders.',
        'Improved quality and stability through unit testing, debugging, and performance optimisation across frontend and backend.',
      ],
      stack: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'REST APIs', 'Redux'],
    },
    {
      company: 'Toyota Astra Motor',
      title: 'Corporate Strategy & PDCA Lead',
      period: 'Feb 2013 — Oct 2018',
      summary:
        'Ran the corporate strategy and PDCA cycle, from medium- to long-term planning through divisional execution.',
      highlights: [
        'Coordinated strategy deployment across **2 directorates, 6 subdirectorates, and 22 divisions**.',
        'Managed the Hoshin Kanri framework of **5 Grand Strategies, 20 Key Initiatives, and 35 corporate KPIs**.',
        'Facilitated **Mid-Year and End-Year strategy reviews** so management could assess performance, find gaps, and set corrective actions.',
        'Worked directly with the **President Director, Vice President Director, and four Directors** on company-wide priorities.',
      ],
      stack: ['Hoshin Kanri', 'PDCA', 'KPI management', 'Executive communication'],
    },
    {
      company: 'Fortune Indonesia',
      title: 'Strategic Media Planner',
      period: 'Sep 2011 — Jan 2013',
      highlights: [
        'Planned data-driven media strategies and optimised campaigns against performance metrics and ROI, working with creative, account, and client teams.',
      ],
      stack: ['Media planning', 'Campaign analytics'],
    },
  ] satisfies Role[],

  skills: [
    {
      name: 'Engineering',
      items: ['React', 'TypeScript', 'Next.js', 'React Native', 'Node.js', 'REST APIs', 'Redux', 'Git', 'Jenkins'],
    },
    {
      name: 'Design',
      items: ['Figma', 'Design systems', 'Material UI', 'Ant Design', 'Tailwind CSS'],
    },
    {
      name: 'Product',
      items: [
        'Digital transformation',
        'Process digitalisation',
        'Business process analysis',
        'Workflow optimisation',
        'User adoption',
        'Agile / Scrum',
      ],
    },
    {
      name: 'Strategy',
      items: [
        'Corporate strategy',
        'Strategy deployment',
        'PDCA',
        'KPI & performance management',
        'Stakeholder management',
        'Executive communication',
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      school: 'Bandung Institute of Technology (ITB)',
      degree: "Bachelor's degree, Industrial Engineering",
      notes: [
        'Head of Media & Communication Subdivision, leading cross-functional student teams.',
        'Part of the winning team in the Danone TRUST Competition.',
      ],
    },
  ] satisfies Education[],

  credentials: [
    { name: 'Astra First Line Management Program', issuer: 'PT Astra International', year: '2025' },
    {
      name: 'Astra Basic Management Program (Best Team award)',
      issuer: 'PT Astra International',
      year: '2016',
    },
    { name: 'Company Strategic Planning', issuer: 'PPM Institute of Management', year: '2016' },
    { name: 'High Impact Presentation Skill', issuer: 'Dale Carnegie Training', year: '2014' },
  ] satisfies Credential[],

  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency' },
  ] satisfies Language[],
};

export const isPlaceholder = (text: string) => text.startsWith('[TODO]');
