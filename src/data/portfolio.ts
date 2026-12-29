import workPulseImg from '../assets/work-pulse.jpg';
import workAtelierImg from '../assets/work-atelier.jpg';
import workOrbitImg from '../assets/work-orbit.jpg';
import heroSilhouetteImg from '../assets/hero-silhouette.png';
import lpuLogoImg from '../assets/lpu-logo.svg';

export interface NavItem {
  label: string;
  to: string;
  isAnchor?: boolean;
}

export interface StatItem {
  id: string;
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface PartnerItem {
  id: string;
  name: string;
  initials: string;
  category: string;
  url?: string;
  accent?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  longDescription: string;
  image: string;
  liveUrl: string;
  repoUrl?: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export interface ToolkitColumn {
  heading: string;
  items: string[];
}

const github = 'https://github.com/sushantpDev/';

export const PORTFOLIO = {
  brand: {
    name: 'Sushant',
    fullName: 'Sushant Praveen',
    monogram: '< />',
    tagline: 'Software Engineer',
    copyrightYear: 2026,
    heroHandle: '@sushantpDev',
    heroHandleUrl: github,
    heroLines: ['FULL-STACK DEVELOPER', 'SAAS & E-COMMERCE', 'API & INTEGRATIONS'],
    heroImage: heroSilhouetteImg,
    location: 'India · Working Worldwide',
    email: 'codesusi59@gmail.com',
    availability: 'Open for select projects & roles',
  },

  nav: [
    { label: 'HOME', to: '/' },
    { label: 'WORK', to: '/work' },
    { label: 'PROJECTS', to: '/projects' },
    { label: 'ABOUT', to: '/about' },
    { label: 'CONTACT', to: '#contact', isAnchor: true },
  ] as NavItem[],

  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sushantpraveen/' },
    { label: 'GitHub', url: github },
    { label: 'Instagram', url: 'https://www.instagram.com/hey.sushant28/' },
  ],

  bio: {
    eyebrow: '',
    // Tightened to ~154 chars so it sits cleanly in 4 lines on desktop
    segments: [
      { text: "I'm Sushant. I build " },
      { text: 'full-stack web apps,', highlight: true },
      { text: ' SaaS, and ' },
      { text: 'published integrations', highlight: true },
      { text: ' for Shopify, Slack & Zoho. Clean backends, sharp UIs, ' },
      { text: 'built for production.', highlight: true },
    ],
    ctaLabel: 'MORE ABOUT ME',
    ctaTo: '/about',
  },

  partnersMarquee: {
    watermark: 'WORKS ©',
    ctaLabel: 'SEE THE WORK',
    ctaTo: '/work',
    rowOne: [
      { id: 'p1', name: 'Northstar Labs', initials: 'NL', category: 'Fintech', url: 'https://example.com' },
      { id: 'p2', name: 'Veloce Cloud', initials: 'VC', category: 'Infra', url: 'https://example.com' },
      { id: 'p3', name: 'Kinetix AI', initials: 'KA', category: 'AI Tools', url: 'https://example.com' },
      { id: 'p4', name: 'Mono Studio', initials: 'MS', category: 'Design', url: 'https://example.com' },
      { id: 'p5', name: 'Orbital Pay', initials: 'OP', category: 'Payments', url: 'https://example.com' },
      { id: 'p6', name: 'Fieldnote', initials: 'FN', category: 'SaaS', url: 'https://example.com' },
      { id: 'p7', name: 'Arcadia', initials: 'AR', category: 'Gaming', url: 'https://example.com' },
    ] as PartnerItem[],
    rowTwo: [
      { id: 'p8', name: 'Pulse Metrics', initials: 'PM', category: 'Analytics', url: 'https://example.com' },
      { id: 'p9', name: 'Daybreak', initials: 'DB', category: 'Productivity', url: 'https://example.com' },
      { id: 'p10', name: 'Solis Grid', initials: 'SG', category: 'CleanTech', url: 'https://example.com' },
      { id: 'p11', name: 'Craftline', initials: 'CL', category: 'E-Commerce', url: 'https://example.com' },
      { id: 'p12', name: 'Helios Dev', initials: 'HD', category: 'DevTools', url: 'https://example.com' },
      { id: 'p13', name: 'Meridian', initials: 'MD', category: 'Travel', url: 'https://example.com' },
      { id: 'p14', name: 'Lumen UI', initials: 'LU', category: 'Open Source', url: 'https://example.com' },
    ] as PartnerItem[],
  },

  stats: [
    {
      id: 's1',
      value: 10,
      suffix: '+',
      label: 'projects built',
      description: 'full-stack & SaaS apps',
    },
    {
      id: 's2',
      value: 3,
      suffix: '',
      label: 'integrations published',
      description: 'Shopify, Slack & Zoho People',
    },
    {
      id: 's3',
      value: 2,
      suffix: '+',
      label: 'years experience',
      description: 'building production web apps',
    },
    {
      id: 's4',
      value: 15,
      suffix: '+',
      label: 'technologies',
      description: 'frontend, backend & cloud',
    },
  ] as StatItem[],

  services: {
    eyebrow: 'WHAT I DO',
    title: 'SERVICES',
    items: [
      {
        index: '01',
        title: 'FULL-STACK DEVELOPMENT',
        description:
          'Building production-ready web applications, from responsive interfaces and backend APIs to database architecture, authentication and deployment.',
        tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
      },
      {
        index: '02',
        title: 'API & PLATFORM INTEGRATIONS',
        description:
          'Developing and publishing integrations for Shopify, Slack and Zoho People, including OAuth authentication, webhooks and marketplace approvals.',
        tags: ['REST APIs', 'OAuth 2.0', 'Webhooks', 'Shopify', 'Slack', 'Zoho'],
      },
      {
        index: '03',
        title: 'SAAS & E-COMMERCE DEVELOPMENT',
        description:
          'Building B2B SaaS platforms, custom storefronts, vendor management systems, approval workflows and secure checkout experiences.',
        tags: ['AWS', 'Redis', 'Docker', 'RBAC', 'E-commerce', 'SaaS'],
      },
    ] as ServiceItem[],
  },

  projects: [
    {
      id: 'pulse',
      slug: 'pulse-analytics',
      title: 'PULSE ANALYTICS',
      role: 'LEAD PRODUCT ENGINEER · 2026',
      year: '2026',
      summary:
        'A real-time revenue and cohort intelligence dashboard for fast-moving SaaS teams. Engineered sub-second chart filtering, keyboard-first navigation, and a calm dark interface.',
      longDescription:
        'Pulse replaced three fragmented spreadsheets and slow BI tools with a single snappy workspace. Built with virtualized data tables, streaming WebSocket updates, and a modular token system powering both marketing and app surfaces.',
      image: workPulseImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      tags: ['React', 'TypeScript', 'WebSockets', 'Node.js', 'PostgreSQL'],
      metrics: [
        { label: 'Query latency', value: '82ms' },
        { label: 'Active teams', value: '420+' },
        { label: 'Lighthouse score', value: '99' },
      ],
      highlights: [
        'Custom keyboard command palette (Cmd+K) for instant metric switching.',
        'Virtualized 100k-row cohort table running at steady 60fps.',
        'Automated Slack & email anomaly digests with zero-config rules.',
      ],
    },
    {
      id: 'atelier',
      slug: 'atelier-system',
      title: 'ATELIER UI',
      role: 'DESIGN ENGINEER · 2025',
      year: '2025',
      summary:
        'An accessible multi-brand design system and interactive documentation hub uniting 6 product squads under one set of tokens, primitives, and motion guidelines.',
      longDescription:
        'Atelier established a shared visual language across web and mobile apps, cutting UI delivery time nearly in half while guaranteeing WCAG AA contrast and smooth reduced-motion fallbacks everywhere.',
      image: workAtelierImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      tags: ['Design Tokens', 'React', 'Radix', 'Storybook', 'SCSS'],
      metrics: [
        { label: 'Core components', value: '58' },
        { label: 'Delivery speedup', value: '2.1×' },
        { label: 'Teams adopted', value: '6' },
      ],
      highlights: [
        'Zero-runtime CSS custom property theme engine supporting dark & brand modes.',
        'Live interactive playground embedded on every component doc page.',
        'Automated visual regression checks integrated directly into GitHub PRs.',
      ],
    },
    {
      id: 'orbit',
      slug: 'orbit-studio',
      title: 'ORBIT WORKSPACE',
      role: 'FULL-STACK DEVELOPER · 2025',
      year: '2025',
      summary:
        'Multiplayer whiteboard and sprint planning canvas tailored for distributed engineering teams — featuring live cursors, inline specs, and instant GitHub issue syncing.',
      longDescription:
        'Orbit blends the freedom of an infinite canvas with the discipline of structured engineering workflows. Built on optimistic local state, CRDT syncing, and edge-cached rooms.',
      image: workOrbitImg,
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/',
      tags: ['Next.js', 'CRDT', 'Canvas API', 'Supabase', 'Framer Motion'],
      metrics: [
        { label: 'Concurrent rooms', value: '1.8K' },
        { label: 'Sync delay', value: '<45ms' },
        { label: 'Retention (D30)', value: '68%' },
      ],
      highlights: [
        'Live multiplayer presence with silky spring-interpolated cursors.',
        'Two-way GitHub issue binding with status updates right on the canvas.',
        'Exportable architecture snapshots for stakeholder reviews.',
      ],
    },
  ] as ProjectItem[],

  about: {
    story: 'I joined Shelf Merch in March 2025 as an Associate Software Engineer intern. I built and launched SignatureDay, a group ordering platform that grew to around 3,000 users. In January 2026, I moved into a full-time Software Engineer role.',
    detail: 'Since then, I have developed and published ShelfMerch integrations for Shopify, Slack and Zoho People. My work covers everything from the first OAuth connection to webhook handling and marketplace review.',
    approach: [
      {
        title: 'Start with the people placing the order',
        copy: 'A group T-shirt order involves more than a shopper and a cart. Someone has to approve the order before anyone pays. On SignatureDay, I built role-based approvals and secure checkout around those different responsibilities.',
      },
      {
        title: 'Follow the data across systems',
        copy: 'When I connect two platforms, I start with the action a person takes. Then I trace which permissions the app needs, what event the platform sends and what should change in ShelfMerch.',
      },
      {
        title: 'Build for the people managing the catalog',
        copy: 'Choosing a supplier means checking what they sell, how much you need to order and who to contact. Shelfish puts those details together so the team can compare suppliers without switching between tools.',
      },
      {
        title: 'Take the integration through review',
        copy: 'Shopify, Slack and Zoho People each have their own publishing requirements. I work through those requirements alongside the code, from the permissions requested during installation to the way the app handles incoming events.',
      },
    ],
    education: {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Lovely Professional University (LPU)',
      period: '2020 – 2024',
      grade: 'CGPA 7.0 / 10',
      logo: lpuLogoImg,
    },
    toolkit: [
      { heading: 'Frontend', items: ['React & Next.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Sass & Tailwind CSS', 'Framer Motion'] },
      { heading: 'Backend', items: ['Node.js & Express', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'REST & GraphQL'] },
      { heading: 'Tools & integrations', items: ['Git & GitHub', 'Docker', 'AWS & Vercel', 'Postman', 'OAuth & webhooks', 'Shopify, Slack & Zoho People'] },
    ] as ToolkitColumn[],
  },

  contact: {
    introPrefix: 'Have a project, a collab or an idea?',
    introHighlight: 'Say hi.',
    headline: "LET'S TALK",
    nextPageEyebrow: 'NEXT PAGE',
    nextPageLabel: 'WORK',
    nextPageTo: '/work',
  },
};
