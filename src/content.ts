// All text and links on the site live here. Edit this file to change content — no need to touch the components.

export const links = {
  email: 'genjac.haris@gmail.com',
  github: 'https://github.com/harisgenjac',
  linkedin: 'https://www.linkedin.com/in/haris-genjac/',
  cv: '/Haris_Genjac_CV.pdf',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'focus', label: 'Focus' },
  { id: 'contact', label: 'Contact' },
] as const

export const about = {
  lead: 'QA Automation Engineer with 3+ years of experience, now moving into full-stack development. Based in Sarajevo, Bosnia and Herzegovina.',
  paragraphs: [
    'At OD Have Solution, I work on client projects, writing and maintaining automated tests in TypeScript with Playwright and Cypress, testing REST APIs and validating data with SQL. I work closely with developers, designers and customer teams to make sure features work as intended and issues are caught early.',
    'In 2026, I completed a Full-Stack Web Development bootcamp and built Još vrijedi (FoodWise), a B2B marketplace with React, TypeScript, Node.js and PostgreSQL, tested with Playwright and running CI on GitHub Actions. Through QA work and this project, I understand the full web app flow, from planning and design to development, testing and release.',
    "AI is a big part of how I work. I use AI-assisted development daily for planning, coding, debugging and testing, and I've built skills and workflows that speed up test design and everyday tasks for my QA team.",
    "Before tech, I played professional basketball for 8 years in 10 clubs across 5 countries, which taught me discipline, teamwork and how to adapt quickly. I bring a tester's understanding of how software breaks and a developer's drive to build it right — and I'm open to junior developer and QA automation roles.",
  ],
}

export const strengths = [
  {
    title: 'Full-Stack Development',
    icon: 'code',
    variant: 'blue',
    items: ['React · TypeScript · Tailwind', 'Node.js · Express · REST', 'PostgreSQL · JWT auth'],
  },
  {
    title: 'Test Automation',
    icon: 'check',
    variant: 'soft',
    items: ['Playwright · Cypress', 'Vitest · Supertest · API', 'BDD/Gherkin · Xray · CI/CD'],
  },
  {
    title: 'AI-Assisted Workflow',
    icon: 'spark',
    variant: 'mist',
    items: ['Claude Code daily', 'Skills · subagents · MCP', 'AI workflows for QA teams'],
  },
] as const

export const featuredProject = {
  kicker: 'FULL-STACK · B2B MARKETPLACE',
  title: 'Još vrijedi (FoodWise).',
  description:
    'Stores sell near-expiry food to restaurants so less gets thrown away. 3 roles, partial orders, JWT, BS/EN UI — tested with Vitest, Supertest and Playwright on CI.',
  tags: ['React', 'Node.js', 'PostgreSQL'],
  demo: 'https://josvrijedi.onrender.com',
  code: 'https://github.com/harisgenjac/foodwise',
  image: '/josvrijedi.webp',
  imageAlt: 'Još vrijedi restaurant dashboard',
}

export const testProjects = [
  {
    kicker: 'TEST AUTOMATION · TYPESCRIPT',
    title: 'Playwright E2E Tests.',
    description:
      'End-to-end suite for a demo e-commerce site (practicesoftwaretesting.com). Page Object Model with a page manager and separate test data; covers auth, product search, filter and sort, cart, checkout and payment.',
    tags: ['Playwright', 'TypeScript', 'POM'],
    code: 'https://github.com/harisgenjac/playwright-e2e-tests',
  },
  {
    kicker: 'TEST AUTOMATION · JAVASCRIPT',
    title: 'Cypress E2E Tests.',
    description:
      'End-to-end suite for the Automation Exercise demo site, built with the Page Object Model, fixtures for test data and custom commands.',
    tags: ['Cypress', 'JavaScript', 'Fixtures'],
    code: 'https://github.com/harisgenjac/cypress-e2e-tests',
  },
]

type ExperienceItem = { period: string; role: string; org: string; orgUrl?: string; text: string }

export const experience: ExperienceItem[] = [
  {
    period: 'Sep 2023 – now',
    role: 'QA Automation Engineer',
    org: 'OD Have Solution',
    orgUrl: 'https://www.havesolution.ba/',
    text: 'Playwright and Cypress suites in TypeScript on every PR; E2E, API and mobile testing; Web3 testing in fintech (crypto payments, token minting, wallets); built Claude Code skills that speed up test design for the QA team.',
  },
  {
    period: 'Aug 2023 – now',
    role: 'Youth Basketball Coach',
    org: 'KK "BIG" Visoko',
    orgUrl: 'https://www.instagram.com/kosarkaski_klub_big/',
    text: 'Coaching youth players at the local club; developing their skills and love for the game; building patience, leadership and clear communication.',
  },
  {
    period: '2015 – 2023',
    role: 'Professional Basketball Player',
    org: '',
    text: '10 clubs across Italy, Germany, Spain, Iceland and Bosnia and Herzegovina; a new team, language and system almost every season; adapting fast and performing under pressure.',
  },
]

export const education = [
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    meta: 'Udemy · Sep 2026',
    credential: 'https://www.udemy.com/certificate/UC-7b7765e2-c7fd-4f92-9d38-87c64e322e0c/',
  },
  {
    title: 'Claude Code – The Practical Guide',
    meta: 'Udemy · Oct 2026',
    credential: 'https://www.udemy.com/certificate/UC-10245e75-ced6-4d02-918e-e91eba16d649/',
  },
  { title: 'Quality Assurance Academy', meta: 'QAcademy · Jul 2023' },
  { title: 'Mechanical Engineering', meta: 'CEPS Kiseljak · 2015 – 2017 · left after 2 years to play pro in Spain' },
  { title: 'Gymnasium', meta: 'High school · 2011 – 2015' },
]

export const skills = [
  { group: 'Development', items: 'JavaScript · TypeScript · React · Node.js · Express · Vite · Tailwind CSS · HTML/CSS' },
  { group: 'Databases & APIs', items: 'SQL · PostgreSQL · REST APIs · JWT · Postman' },
  { group: 'Testing', items: 'Playwright · Cypress · Vitest · Supertest · Testing Library · BDD/Gherkin · Xray' },
  { group: 'Tools & Process', items: 'Git/GitHub · GitHub Actions · CI/CD · Jira · Agile/Scrum' },
  {
    group: 'AI-Assisted Development',
    items: 'Claude Code · AI agents · Subagents · MCP · Hooks · Skills · Context engineering · Prompt engineering',
  },
]

export const focus = {
  intro: "The areas I'm most curious about — where I'm learning and building next.",
  blockchain: {
    kicker: '01 · BLOCKCHAIN & FINTECH',
    title: 'Intrigued by how money moves on-chain.',
    text: "Working on fintech and Web3 products, I've tested crypto payments, auto-reconciliation, token minting, and both custodial and non-custodial wallets end to end. Seeing these systems up close sparked a real curiosity — about where on-chain payments are heading, and how money, ownership and trust change when they're built on blockchain. I want to keep going deeper, and eventually build these systems myself.",
    listTitle: "WHAT I'M CURIOUS ABOUT",
    list: [
      'Centralization vs. decentralization, and when each one makes sense',
      'How smart contracts are designed, and what makes them safe',
      'Permissioned tokens and on-chain compliance (ERC-3643) and identity (KYC)',
      'Tokenization of real-world assets like bonds, real estate and funds',
      'How stablecoins and EVM chains connect traditional finance with Web3',
    ],
    tags: ['Smart contracts', 'ERC-3643', 'On-chain identity', 'Tokenization', 'Stablecoins', 'DeFi vs. CeFi'],
  },
  ai: {
    kicker: '02 · AI-ASSISTED ENGINEERING',
    title: 'AI is part of how I work, every day.',
    text: "I use AI daily, but what excites me most is how it's changing the way software gets built. I've rebuilt several of my own workflows around AI, from generating test scenarios straight from Jira tickets to drafting documentation, and saw how much faster and more consistent they became. Now I'm exploring how agents, context and tools can work as real members of a development team.",
    listTitle: "WHAT I'M EXPLORING",
    list: [
      'AI agents and subagents that plan, code and review together',
      'Context engineering and MCP: connecting AI to real codebases, tools and data',
      'Automating everyday dev and QA workflows with skills and hooks',
      'RAG: AI that answers from real docs, codebases and data',
      'Testing AI itself: evals, reliability and catching wrong answers',
      'Building AI features into web apps, not just using AI to write them',
    ],
    tags: ['Claude Code', 'AI agents', 'MCP', 'Context engineering', 'AI evals', 'LLM-powered features'],
  },
}
