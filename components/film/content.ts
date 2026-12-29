// Facts come from the previous home page (index.html) and the CV (components/cv/content.ts). Do not add figures that are not there.
export const vitals = [
  { value: '14+', label: 'years building payment infrastructure that has to be correct' },
  { value: '$200M+', label: 'settled at Onda Finance in PIX, USD and USDT' },
  { value: '0', label: 'downtime while getting there' },
  { value: '3×', label: 'CTO: Brokerse, Onda Finance, PrismaPay' },
  { value: '4×', label: 'co-founder' },
];

export const stakes = [
  {
    title: 'A payment can never run twice.',
    text: 'Idempotent money flows. A retry stays a retry, and never becomes a second charge.',
  },
  {
    title: 'Every cent has to be explained.',
    text: 'Append-only, double-entry ledgers, reconciled against the bank.',
  },
  {
    title: 'Dirty money has to stop at the door.',
    text: 'KYC, KYB, AML and KYT built as blocking states, not as reports someone reads later.',
  },
  {
    title: 'The wrong person can never get in.',
    text: 'AES-256-GCM encryption, two-factor authentication, device fingerprinting and IP whitelisting.',
  },
  {
    title: 'And the regulator will ask how.',
    text: 'At PrismaPay I own the technical side of regulation, including the Central Bank dossier and LGPD.',
  },
];

export const work = [
  {
    title: 'Onda Finance',
    kind: 'OTC desk',
    hook: 'From zero to $200M+, without going down.',
    built: 'A high-frequency OTC trading platform that settles PIX, USD and USDT on an event-driven architecture.',
    result: 'Scaled from 0 to $200M+ in volume with zero downtime.',
    stack: ['Next.js', 'Node.js', 'AWS', 'Fireblocks'],
  },
  {
    title: 'PrismaPay',
    kind: 'Digital account & BaaS',
    hook: 'One account for fiat and crypto.',
    built:
      'A Brazilian digital account and BaaS platform: PIX, boleto and TED, plus crypto with custody and sanctions screening, and a partner API for B2B clients.',
    result: 'Took the product from fiat to fiat plus crypto, on a ledger reconciled against the bank.',
    stack: ['BaaS', 'PIX', 'Crypto custody', 'PostgreSQL'],
  },
  {
    title: 'Trading Engine',
    kind: 'Multi-exchange',
    hook: 'Many exchanges. One engine. Real time.',
    built:
      'A low-latency engine for real-time OTC and copy-trade across major liquidity providers, including Binance.',
    // TODO: the source page gives no measured result for this project.
    result: null,
    stack: ['Node.js', 'CCXT', 'WebSockets'],
  },
];

export const roles = [
  {
    when: 'Mar 2026 – Present',
    company: 'PrismaPay',
    role: 'Co-Founder & CTO',
    text: 'Own technology end to end: architecture, security, and the technical side of Central Bank regulation.',
  },
  {
    when: 'Mar 2026 – Present',
    company: 'Skyw3b Capital, via Takel',
    role: 'Technical Advisor',
    text: "Rebuilt the platform's v2 from scratch and built the multi-tenant payment gateway designed for $100M+ in projected volume.",
  },
  {
    when: 'Feb 2026 – Present',
    company: 'Clarian Finance',
    role: 'Co-Founder & Fractional CTO',
    text: 'Architecture of the core banking platform: append-only double-entry ledger, idempotent money flows, fiat and crypto rails.',
  },
  {
    when: 'Apr 2025 – Present',
    company: 'Date a Home Brasil',
    role: 'Co-Founder & Technical Advisor',
    text: 'Advise on fundraising, product direction and architecture for the platform I originally built.',
  },
  {
    when: 'Sep 2024 – Apr 2025',
    company: 'Onda Finance',
    role: 'Co-Founder & CTO',
    text: 'Took a high-frequency OTC platform to more than $200M in settled volume and owned the technical direction of the group.',
  },
  {
    when: 'Oct 2022 – Apr 2025',
    company: 'Date a Home Brasil',
    role: 'Co-Founder & Founding Engineer',
    text: 'Founding engineer: microservices, a NestJS backend on PostgreSQL and AWS, and the delivery pipelines.',
  },
  {
    when: 'Jan 2018 – Apr 2025',
    company: 'Brokerse',
    role: 'Co-Founder & CTO',
    text: 'Led technology for seven years, from the first line of code to the exit.',
  },
];

export const lead = [
  {
    title: 'Architecture',
    text: 'I own it, and I stay in the code. Security, anti-fraud and anti-money-laundering controls are designed into the money path, not added after it.',
  },
  {
    title: 'Team',
    text: 'I mentor hands-on, make the hard decisions under pressure, and coordinate hybrid teams of engineers and AI agents.',
  },
  {
    title: 'Delivery',
    text: 'I finish. Seven years at Brokerse, from the first line of code to the exit. A full platform rebuilt from scratch at Skyw3b.',
  },
];

export const stack = [
  { purpose: 'Move money', tools: 'Double-entry ledgers, PIX, boleto and card, on/off-ramp, OTC RFQ, Fireblocks' },
  { purpose: 'Build the core', tools: 'TypeScript (Bun and Node.js), Rust, Blood, Python, ReScript, PostgreSQL, RabbitMQ' },
  { purpose: 'Keep it running', tools: 'AWS, Docker, Terraform, CircleCI, observability' },
  { purpose: 'Put it in people’s hands', tools: 'Next.js, React, Angular' },
  { purpose: 'Go on-chain', tools: 'Solana, Anchor, Solidity, CCXT' },
];

export const openSource = [
  {
    name: 'cyanblood',
    href: 'https://github.com/rodrigooler/cyanblood',
    text: 'A backend generator for Blood. Write tables and business rules, get the SQL, migrations, routes, validation and tests. Pre-alpha.',
  },
  {
    name: 'codepeek',
    href: 'https://github.com/rodrigooler/codepeek',
    text: 'Code lookups for coding agents in few bytes, written in Blood.',
  },
  {
    name: 'Raxion',
    href: 'https://github.com/rodrigooler/raxion',
    text: 'A sovereign SVM rollup on Solana for verifiable AI inference. Solo-founder project, active since January 2026.',
  },
  {
    name: 'Try-TypeScript',
    href: 'https://github.com/rodrigooler/try-typescript',
    text: 'Learn TypeScript in 150+ interactive lessons with real-time execution, in two languages. Partially open source.',
  },
  {
    // TODO: the source page has no repository link for DataStudio.
    name: 'DataStudio',
    href: null,
    text: 'A multi-driver database tool for working with different data sources in one place.',
  },
];

/** Rendered on the page and repeated as FAQPage JSON-LD, so each answer has to stand on its own. */
export const faq = [
  {
    question: 'Who is Rodrigo Oler?',
    answer:
      'Rodrigo Oler is a CTO and software engineer based in São Paulo, Brazil, with 14+ years building payment infrastructure: ledgers, PIX, core banking, crypto rails and OTC trading desks. Co-founder and CTO at PrismaPay, and co-founder and fractional CTO at Clarian Finance.',
  },
  {
    question: 'What has Rodrigo built in payments and fintech?',
    answer:
      'At Onda Finance, an OTC trading platform that went from 0 to $200M+ in volume, settling PIX, USD and USDT with zero downtime. At PrismaPay, a digital account and BaaS platform for fiat and crypto. At Clarian Finance, a core banking platform on an append-only, double-entry ledger. At Skyw3b, a multi-tenant payment gateway.',
  },
  {
    question: 'Does Rodrigo still write code?',
    answer:
      'Yes. Rodrigo owns the architecture and stays in the code: TypeScript on Bun and Node.js, Rust, Blood, Python and PostgreSQL at the core, Next.js and React at the front, AWS, Docker and Terraform underneath.',
  },
  {
    question: 'Is Rodrigo available for remote roles?',
    answer:
      'Yes. Rodrigo is open to senior and lead engineering roles, founding teams and selective consulting, remote preferred, working in English and Portuguese. Email roodrigoprogrammer@gmail.com.',
  },
];
