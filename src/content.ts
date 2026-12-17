// Single source of truth for all page copy. Rendered to static HTML at build time.

const JOB_TITLE = 'Hands-on CTO / Product Engineer / Software Architect'

export const SITE = {
  url: 'https://www.miroslaw-shpak.dev',
  cvPdf: '/cv/miroslaw-shpak-cv.pdf',
  name: 'Miroslaw Shpak',
  alternateNames: ['Mirosław Shpak', 'Myroslav Shpak', 'Мирослав Шпак', 'bytesbay'],
  title: `Miroslaw Shpak | ${JOB_TITLE}`,
  description:
    'Miroslaw Shpak, hands-on CTO and product engineer in Wrocław, Poland. 11 years building crypto, betting, agrotech and AI infrastructure products.',
  ogDescription:
    '11 years building software. Hands-on CTO and product engineer across crypto, betting, agrotech and AI infrastructure.',
  jobTitle: JOB_TITLE,
  location: { city: 'Wrocław', country: 'PL', countryName: 'Poland' },
  email: 'miroslaw.shpak@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/miroslaw-shpak/',
    github: 'https://github.com/bytesbay',
    telegram: 'https://t.me/bytesbay',
    devto: 'https://dev.to/bytesbay',
    hashnode: 'https://hashnode.com/@bytesbay',
  },
  repo: 'https://github.com/bytesbay/miroslaw-shpak.dev',
}

export const HERO = {
  eyebrow: `${SITE.jobTitle} · Wrocław, Poland`,
  lead:
    'I build products from scratch. I design the architecture, write code and lead the team.',
}

export const STATS = [
  { value: '11', unit: 'years', label: 'in commercial software, coding since 15' },
  { value: '$13.75M', unit: '', label: 'raised by projects I helped build' },
  { value: '~$30M', unit: '', label: 'peak TVL in contracts I designed and wrote. They were never hacked.' },
  { value: '$10M+', unit: '', label: 'in daily trading volume for the WOD token from World of Defish' },
  { value: '2', unit: 'acquisitions', label: 'companies I helped build, including one successful exit' },
  { value: '20', unit: 'people', label: 'largest team I have led' },
]

export const ABOUT =
  "Some projects started with my own idea; on others, I led the technical side. I have a good eye for design and branding, and contribute to both. I've spent five years as a CTO in crypto. I know the EVM and Solana VM end to end, and I've written a lot of Solana contracts in Rust."

export const STACK: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'Solidity', 'Rust', 'Python', 'PHP', 'C/C++ from the good old days'] },
  { group: 'Backend', items: ['Node.js', 'Bun', 'NestJS', 'Hono', 'GraphQL', 'WebSockets', 'MongoDB', 'PostgreSQL', 'Redis', 'RabbitMQ', 'event-driven systems'] },
  { group: 'Web3', items: ['EVM', 'Foundry', 'Hardhat', 'viem / wagmi', 'ERC-4337', 'Chainlink', 'Solana VM', 'BRC-20 / Ordinals', 'TON'] },
  { group: 'Frontend & 3D', items: ['React / Next.js', 'Vue / Nuxt', 'Three.js', 'GLSL', 'Unity', 'Unreal Engine'] },
  { group: 'Infrastructure', items: ['Linux/UNIX', 'Kubernetes', 'Helm', 'werf', 'ArgoCD', 'Docker', 'GitHub Actions', 'AWS', 'GCP', 'Cloudflare'] },
  { group: 'AI', items: ['PI', 'Claude Code', 'Codex', 'OpenAI', 'MCP', 'Tool calling', 'Multi-agent orchestration', 'RAG'] },
]

// tags marked with a heart on the site
export const FAVORITES = ['Rust', 'EVM', 'MongoDB', 'PostgreSQL', 'GLSL', 'Vue / Nuxt', 'Kubernetes', 'PI']

export const APPROACH = [
  {
    title: 'From idea to launch',
    text: 'The Autopilot started with my idea for a non-custodial yield protocol. In a team of three, I designed the architecture and built the contracts, backend and automation. I also helped with product design and the community.',
  },
  {
    title: 'Small teams, full products',
    text: 'As CTO of GetPicks, I led a team of five engineers. I handled system design and wrote the entire backend and smart contracts for our onchain betting platform.',
  },
  {
    title: 'Agents in production',
    text: "I built Kvicket's cloud AI harness from scratch. At GetPicks, my agents monitor and manage risk, help settle complex bets and flag production issues.",
  },
]

export type Role = {
  id: string
  company: string
  role: string
  period: string
  place: string
  summary: string
  points?: string[]
  projects?: { name: string; href: string; year: number; text: string }[]
  stack?: string
  link?: { href: string; label: string }
}

export const CAREER: Role[] = [
  {
    id: 'kvicket',
    company: 'Kvicket',
    role: 'Co-founder & CTO',
    period: 'Jul 2026 to Present',
    place: 'Registered in Los Angeles, remote',
    summary:
      'I co-founded Kvicket with two friends. We built an ERP and ticketing platform for promoters, touring acts and performing groups. The platform handled €500K in ticket sales over the last three months.',
    points: [
      'I built the backend, payments, infrastructure and a custom cloud AI harness from scratch and led the platform from idea to paying customers.',
      'Organizers build their own venue seating plans, set seat prices and sell through branded checkout or partner channels. All sales channels share one inventory and door list. The door scanner works offline.',
      "The AI agents wait for a person's approval before changing anything involving money, seats or prices.",
    ],
    link: { href: 'https://www.kvicket.com/', label: 'kvicket.com' },
  },
  {
    id: 'studio',
    company: 'Lumenyx LTD',
    role: 'Co-founder & CTO',
    period: 'Aug 2023 – Present',
    place: 'Larnaca, Cyprus, remote',
    summary:
      'I led architecture, development and hiring at our 10-person venture studio.',
    projects: [
      {
        name: 'GetPicks', href: 'https://getpicks.app', year: 2026,
        text: 'Onchain DFS betting with prediction-market elements. As CTO, I wrote the entire backend and smart contracts. $2.5M raised.',
      },
      {
        name: 'The Autopilot', href: 'https://theautopilot.xyz', year: 2025,
        text: 'I designed this DeFi yield protocol on Base and Optimism. My contracts held about $30M at peak. Investment funds were among our users. The company was acquired.',
      },
      {
        name: 'BefiLabs', href: 'https://befilabs.com', year: 2024,
        text: 'I co-developed the idea for this BRC-20 exchange, designed the architecture, led a team of four and wrote the backend and contracts. $8M raised.'
      },
      {
        name: 'AlgalonAI', href: 'https://algalon.ai', year: 2023,
        text: 'AI chat for swaps. Co-CTO for infrastructure, backend and model fine-tuning. About 1,000 DAU at peak.',
      },
      {
        name: 'InteractWith', href: 'https://interactwith.com', year: 2023,
        text: 'I designed and built onchain indexing for enterprise clients.',
      },
    ],
    stack: 'TypeScript, Solidity/Foundry, Rust, Next.js, Hono, MongoDB, Kubernetes',
  },
  {
    id: 'defish',
    company: 'World of Defish / Poolz Finance',
    role: 'CTO',
    period: 'Oct 2021 – Aug 2023',
    place: 'Odesa',
    summary:
      'A DeFi/NFT game with a hybrid onchain/offchain economy. I designed the architecture from scratch when onchain games had few good examples, then built and led a 15-person team.',
    points: [
      'My team shipped web and Unity (C#) games, an NFT marketplace, staking and audited contracts. I wrote the Solana contracts in Rust.',
      'Helped design the game economy and contributed to gameplay, design and branding. Worked with technical partners and represented the project to its community.',
      '$3M raised, 30K users, about 1K weekly active, $500K+ TVL. The WOD token passed $10M in daily trading volume.',
      'Delivered the roadmap through the crypto winter and the start of the war. World of Defish was acquired after almost two years.',
    ],
    stack: 'TypeScript/NestJS, Vue/Nuxt, React, Solidity/Hardhat, Rust/Solana, Three.js, GLSL, Unity (C#) by my team',
  },
  {
    id: 'shuttle',
    company: 'Shuttle Software',
    role: 'Founder & CTO',
    period: 'Nov 2020 – Oct 2021',
    place: 'Los Angeles',
    summary:
      'My own studio building dApps, NFT and DeFi products for US clients. I built its 3D website from scratch, and this site grew out of it.',
    points: ['Also co-founded B2D (part-time, 2021): an outstaff platform for hiring, hourly billing and contracts. Still running.'],
    link: { href: 'https://shuttlesoftware.com', label: 'shuttlesoftware.com' },
  },
  {
    id: 'smart-fertilizer',
    company: 'Smart Fertilizer (now IPNUK) / Yellow Brick Technologies',
    role: 'Technical Lead',
    period: 'Aug 2019 – Jan 2021',
    place: 'London, remote',
    summary:
      'Led an existing 20-person team modernizing a scientific agtech platform. Chose an API layer around a 25-year-old Visual Basic calculation core that could not be rewritten within the project. Designed a microservice architecture around the team\'s existing Vue/Laravel, .NET and Node.js skills.',
    points: ['Worked with scientists on soil analysis, sensor data and satellite imagery.'],
    link: { href: 'https://ipnuk.com', label: 'ipnuk.com' },
  },
  {
    id: 'coelix',
    company: 'Coelix',
    role: 'Head Software Architect (R&D)',
    period: 'Sep 2018 – Aug 2019',
    place: 'Odesa',
    summary:
      'Systems for Israeli clients: high-load Laravel/MySQL apps that handled peaks of 50K+ concurrent users after Instagram campaigns, Vue visual builders, React Native apps and the infrastructure. My first distributed systems, with a team of 5.',
  },
  {
    id: 'quarnuts',
    company: 'Quarnuts',
    role: 'Full-stack Developer',
    period: 'Jun 2016 – Aug 2018',
    place: 'Odesa',
    summary:
      'Systems for large Ukrainian companies on Vue, Laravel, WordPress and Drupal. Also C++ in Unreal Engine 4 for a VR apartment showroom for Foxtrot.',
  },
  {
    id: 'early',
    company: 'Agroinvestgroup & freelance',
    role: 'C/C++ and web developer',
    period: '2012 – 2016',
    place: 'Odesa',
    summary:
      'Started getting paid for code at 15. Six months of C/C++ for STM32 controllers in an agricultural sorting terminal, and freelance web work on WordPress, Drupal and Laravel.',
  },
]

export const OPEN_SOURCE = [
  {
    name: 'web3-token',
    repo: 'bytesbay/web3-token',
    href: 'https://github.com/bytesbay/web3-token',
    text: 'Wallet sign-in for dApps through signed messages, EIP-4361.',
    stars: 368,
  },
  {
    name: 'chain-syncer',
    repo: 'bytesbay/chain-syncer',
    href: 'https://github.com/bytesbay/chain-syncer',
    text: 'Indexes EVM events for dApp backends. A lighter alternative to The Graph.',
    stars: 25,
  },
  {
    name: 'PI-GPUI',
    repo: 'bytesbay/pi-gpui',
    href: 'https://pi-gpui.dev',
    text: 'An editor I built for pi coding agent users. Yes, you can call it niche.',
    stars: 98,
  },
]

export const AI_STACK =
  'My daily setup is pi with PI-GPUI, an AI harness UI I built, next to Claude Code and Codex. Mostly Claude for coding and design, OpenAI for research and code review. Technical writing on dev.to and Hashnode as @bytesbay.'

export const CONTACT = {
  lead:
    'Open to Senior/Staff Product Engineer, Tech Lead and hands-on CTO roles. Crypto, betting (iGaming) and AI infrastructure first, agrotech, fintech and SaaS too. Remote, hybrid or on-site, and open to relocation.',
  details: 'Based in Wrocław, Poland. Polish work permit, no sponsorship needed. B2B via Polish JDG, or via my US company, Business To Developers Inc., for US clients. Full-time employment works as well.',
}

export const INTERESTS = [
  'Agentic Ops',
  'Military tech (served as a sergeant in the Armed Forces of Ukraine in 2024)',
  'Betting and prediction markets',
  'Blockchain',
  'AR/VR, shaders and games',
]

export const EDUCATION = 'BSc in Computer Science, Odesa Polytechnic National University, 2017–2019'
export const LANGUAGES = 'English C2. Ukrainian and Russian native.'
export const MOTTO = 'Giterminism and transparency cultist.'

export const DOMAINS = [
  ['Crypto / Blockchain', '5 years', 'EVM / Solana VM end to end. Smart contracts, exchanges and non-custodial protocols.'],
  ['Betting / iGaming', '1 year', 'Onchain betting, settlement, risk management, vault security, operations automation.'],
  ['Gamedev', '2 years', 'Web and Unity games, NFT marketplaces, Three.js and GLSL.'],
  ['Agtech', '1.5 years', 'Scientific calculations, soil analysis, sensors and satellite imagery.'],
  ['Hardware / IoT', '6 months', 'C/C++ for STM32 controllers.'],
  ['AI / Agentic Ops', 'In production', 'Cloud AI harness for concert organizers. Agents for risk management, bet settlement, internal tools and CI/CD, from tests and deployment to production monitoring.'],
]

// Story chapters in scroll order. `len` is sticky length in viewport heights.
export const CHAPTERS = [
  { id: 'hello', label: 'Hello' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'approach', label: 'Transit' },
  { id: 'career', label: 'Career' },
  { id: 'open-source', label: 'Open source' },
  { id: 'contact', label: 'Contact' },
] as const
