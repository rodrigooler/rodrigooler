// The CV has to fit in two A4 pages. After a change here, run `npm run cv:pdf`: it rebuilds the PDF and fails on a third page.
export const summary =
  'CTO and co-founder in fintech, with three CTO roles and 14+ years building payment infrastructure that has to be correct. I work where a mistake costs someone money: ledgers, PIX, core banking, crypto rails and OTC desks. I own architecture, security and the technical side of Central Bank regulation, and I still write the code, mostly in TypeScript (Bun), Rust, Blood, Python and PostgreSQL.';

export const numbers = [
  { value: '$200M+', label: 'settled at Onda Finance in PIX, USD and USDT' },
  { value: '0', label: 'downtime while getting there' },
  { value: '3×', label: 'CTO: Brokerse, Onda Finance, PrismaPay' },
  { value: '7 years', label: 'at Brokerse, from first line of code to exit' },
];

export const roles = [
  {
    company: 'PrismaPay',
    place: 'São Paulo / Remote',
    role: 'Co-Founder & CTO',
    when: 'Mar 2026 – Present',
    points: [
      'Own technology end to end for a Brazilian digital account and BaaS platform: architecture, roadmap, vendors, security and the technical side of regulation, including the Central Bank dossier and LGPD.',
      'Took the product from fiat (PIX, boleto, TED) to fiat plus crypto, with custody and sanctions screening, and opened a partner API to B2B clients.',
      'Keep the ledger reconciled against the bank, and design security, anti-fraud and anti-money-laundering controls into the money path.',
    ],
  },
  {
    company: 'Skyw3b Capital',
    place: 'via Takel / Remote',
    role: 'Technical Advisor',
    when: 'Mar 2026 – Present',
    points: [
      "Rebuilt the platform's v2 from scratch on ElysiaJS, Bun, Drizzle ORM and PostgreSQL 17.",
      'Built the multi-tenant payment gateway for PIX, boleto and card, designed for $100M+ in projected volume.',
      'Designed the append-only double-entry ledger with real-time balances, and the async event pipeline (RabbitMQ and SSE) for transactions and webhooks.',
      'Implemented AES-256-GCM encryption, TOTP two-factor authentication, device fingerprinting and IP whitelisting.',
      'Coordinate hybrid teams of engineers and AI agents for code review and delivery, now adding new liquidity providers.',
    ],
  },
  {
    company: 'Clarian Finance',
    place: 'São Paulo / Remote',
    role: 'Co-Founder & Fractional CTO',
    when: 'Feb 2026 – Present',
    points: [
      'Own the architecture of the core banking and BaaS platform: append-only double-entry ledger, idempotent money flows and partner integrations behind stable internal contracts.',
      'Fiat rails (PIX, boleto and card) and crypto rails (on-ramp, off-ramp and OTC RFQ) built against Central Bank requirements, with KYC, KYB, AML and KYT as blocking states.',
      'Hands on the code: Bun with TypeScript and ReScript over PostgreSQL.',
    ],
  },
  {
    company: 'Onda Finance',
    place: 'São Paulo / Remote',
    role: 'Co-Founder & CTO',
    when: 'Sep 2024 – Apr 2025',
    points: [
      'Scaled a high-frequency OTC trading platform from 0 to $200M+ in volume with zero downtime, settling PIX, USD and USDT on an event-driven architecture (Next.js, Node.js, AWS, Fireblocks).',
      'Owned the technical direction of the group: banking and crypto rails, integration with Brokerse and the engineering decisions behind the consolidation.',
      'Became CTO when Onda invested in Brokerse and brought it into its holding. Exited both companies together.',
    ],
  },
  {
    company: 'Date a Home Brasil',
    place: 'Rio de Janeiro / Remote',
    role: 'Co-Founder, Founding Engineer, then Technical Advisor',
    when: 'Oct 2022 – Present',
    points: [
      'Founding engineer until April 2025: microservices with REST APIs, a NestJS backend on PostgreSQL (AWS RDS), an Angular frontend with SSR, and the CircleCI pipelines for staging and production.',
      'Since then, advise on fundraising, investor conversations, product direction and architecture as an equity-holding co-founder.',
    ],
  },
  {
    company: 'Brokerse',
    place: 'London, UK / Remote',
    role: 'Co-Founder & CTO',
    when: 'Jan 2018 – Apr 2025',
    points: [
      'Co-founded the company and led its technology for seven years, from the first line of code to the exit.',
      'Owned the architecture and full lifecycle of a crypto investment platform with copy trading and social trading, later an OTC desk with an RFQ flow for quoting and settling large orders.',
      'Drove new products, maintenance and production operation alongside the engineering team.',
    ],
  },
];

export const skills = [
  { name: 'Payments', items: 'Double-entry ledgers, PIX, boleto and card, BaaS, on/off-ramp, OTC RFQ, KYC/KYB, AML/KYT' },
  { name: 'Languages', items: 'TypeScript (Bun and Node.js), Rust, Blood, Python, ReScript' },
  { name: 'Backend', items: 'PostgreSQL, RabbitMQ, NestJS, ElysiaJS, Drizzle ORM, FastAPI, REST APIs' },
  { name: 'Cloud', items: 'AWS, Docker, Terraform, NGINX, CI/CD, observability' },
  { name: 'Web3 & AI', items: 'Solana, Anchor, SVM, Solidity, CCXT, zk-ML, LLM agents' },
  { name: 'Frontend', items: 'Next.js, React, Angular' },
];

export const openSource = [
  { name: 'cyanblood', href: 'https://github.com/rodrigooler/cyanblood', text: 'Backend generator for Blood: tables and business rules in, SQL, routes, validation and tests out. Pre-alpha.' },
  { name: 'codepeek', href: 'https://github.com/rodrigooler/codepeek', text: 'Code lookups for coding agents in few bytes, written in Blood.' },
  { name: 'Raxion', href: 'https://github.com/rodrigooler/raxion', text: 'Sovereign SVM rollup on Solana for verifiable AI inference. Solo founder, since January 2026.' },
  { name: 'Try-TypeScript', href: 'https://github.com/rodrigooler/try-typescript', text: '150+ interactive TypeScript lessons with real-time execution, in two languages.' },
  { name: 'DataStudio', href: null, text: 'Multi-driver database tool for working with different data sources in one place.' },
];

export const education = [
  { course: 'Postgraduate, Risk Management and Cybersecurity', school: 'CENES', when: '2026, in progress' },
  { course: 'Postgraduate, Algorithms and Data Structures', school: 'CENES', when: '2022 – 2023' },
  { course: 'BSc, Information Systems', school: 'Universidade de Franca (Unifran)', when: '2012 – 2015' },
];

export const languages = 'Portuguese (native), English (professional)';
