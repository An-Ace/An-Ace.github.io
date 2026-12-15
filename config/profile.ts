/**
 * Profile content for the regular pages (/about, /career, /projects, /contact).
 * Source of truth: about-me.md. The interactive world on "/" reads config/themeConfig.json.
 */

export interface ProfileLink {
  label: string
  url: string
}

export interface CareerRole {
  company: string
  companyUrl?: string
  brand?: string
  /** Company logo, served from /public (square image) */
  logo?: string
  role: string
  type?: string
  period: string
  note?: string
  current?: boolean
  products: Array<{ name: string; url?: string; logo?: string; desc: string; highlight?: string }>
}

export interface PersonalProject {
  id: string
  name: string
  url: string
  domain: string
  role: string
  tagline: string
  description: string
  highlights: string[]
  stack: string[]
}

export const profile = {
  name: 'Muhammad Nasrulloh',
  nickname: 'Anas',
  headline: 'Fullstack Developer · DevOps · Database Engineer',
  location: 'Mojokerto, Indonesia',
  status: 'Open to full-time, remote, and freelance opportunities',

  summary: [
    "I'm Muhammad Nasrulloh (Anas), a Fullstack Developer with about 3 years of experience taking web applications from idea to production and keeping them running. My main focus is the TypeScript ecosystem (Next.js, Nuxt, NestJS, Node/Bun), with hands-on experience in Go, containerization, and self-hosted infrastructure.",
    'Beyond application code, I handle DevOps (Docker, Nginx, Kubernetes, VPS, CI/CD) and databases (MongoDB, PostgreSQL, MySQL, Redis), so I can own a product end to end: frontend, backend, deployment, and maintenance. I have led a backend team and shipped a wide range of products, including an LMS, e-commerce platforms, an F&B POS, AI-powered SaaS, and a survey platform for a national bank.',
    'I also run NiagaCenter, a multi-product tech startup I founded and build myself.'
  ],

  stats: [
    { value: '3+', label: 'Years shipping to production' },
    { value: '10+', label: 'Products built & maintained' },
    { value: '2,000+', label: 'Users on vistudio.id' },
    { value: '3', label: 'Products of my own' }
  ],

  strengths: [
    {
      title: 'Fullstack TypeScript',
      desc: 'Next.js, Nuxt, React and Vue on the frontend; Node.js, Bun and NestJS on the backend, plus Go where it fits.'
    },
    {
      title: 'DevOps & Infrastructure',
      desc: 'Docker, Kubernetes, Nginx, Dokploy, Linux VPS and GitHub Actions: from first deploy to self-hosted production.'
    },
    {
      title: 'Databases',
      desc: 'PostgreSQL, Supabase, MySQL, MongoDB and Redis: schema design, caching and keeping queries fast.'
    },
    {
      title: 'Integrations',
      desc: 'WhatsApp gateways, Indonesian and international payment gateways, webhooks and n8n automation.'
    }
  ],

  stack: [
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Go', 'SQL'] },
    { group: 'Frontend', items: ['Next.js', 'React', 'Nuxt', 'Vue', 'Tailwind CSS', 'Framer Motion'] },
    { group: 'Backend & Runtime', items: ['Node.js', 'Bun', 'NestJS', 'REST API', 'Webhooks', 'Better Auth'] },
    { group: 'Databases & Caching', items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Redis'] },
    {
      group: 'DevOps & Cloud',
      items: ['Docker', 'Kubernetes', 'Nginx', 'Dokploy', 'Linux VPS', 'Vercel', 'GitHub Actions']
    },
    { group: 'Version Control', items: ['Git', 'SVN', 'GitHub'] }
  ],

  integrations: [
    {
      group: 'WhatsApp Gateway',
      items: ['WhatsApp Business API (Official)', 'Evolution API', 'WAHA']
    },
    {
      group: 'Indonesian Payments',
      items: ['QRIS', 'Xendit', 'Midtrans', 'Tripay', 'iPaymu', 'Virtual Accounts', 'E-Wallets']
    },
    { group: 'International Payments', items: ['Stripe', 'PayPal'] },
    { group: 'Workflow Automation', items: ['n8n'] }
  ],

  tools: ['Claude Code', 'VS Code', 'Navicat', 'Postman', 'Figma', 'Dokploy', 'n8n'],

  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Fluent' }
  ],

  education: {
    degree: 'Diploma (D3) in Informatics Engineering',
    school: 'Politeknik Elektronika Negeri Surabaya (PENS)',
    location: 'Surabaya, Indonesia',
    period: 'Aug 2020 – Jul 2023'
  },

  career: [
    {
      company: 'XPRO Group Indonesia',
      logo: '/images/logos/xprogroup.webp',
      role: 'Fullstack Developer & DevOps',
      period: 'Aug 2026 – Dec 2026',
      current: true,
      products: [
        { name: 'CMS', desc: 'Content management system.' },
        { name: 'E-commerce Store', desc: 'Online store.' }
      ]
    },
    {
      company: 'PT. Mitra Kanigara Solusi',
      brand: 'Roket Market',
      companyUrl: 'https://roketmedia.id',
      logo: '/images/logos/roketmarket.webp',
      role: 'Fullstack Developer & Cloud Engineer',
      type: 'Full-time',
      period: 'Aug 2025 – Jul 2026',
      note: 'Continuing as a freelancer to date',
      products: [
        {
          name: 'vistudio.id',
          url: 'https://vistudio.id',
          logo: '/images/logos/vistudio.webp',
          desc: 'AI-powered content generator, built as a two-person team with the owner.',
          highlight: '2,000+ users · IDR 300M+ revenue'
        },
        { name: 'roketchat.com', url: 'https://roketchat.com', logo: '/images/logos/roketchat.webp', desc: 'AI-powered chat agent automation platform.' },
        {
          name: 'roketmarket.com',
          url: 'https://roketmarket.com',
          logo: '/images/logos/roketmarket.webp',
          desc: 'E-commerce platform for digital products, courses, and services.'
        },
        { name: 'Client landing pages', desc: 'Landing page development for numerous clients.' }
      ]
    },
    {
      company: 'MyBuild',
      companyUrl: 'https://mybuild.id',
      logo: '/images/logos/mybuild.webp',
      role: 'Backend Team Lead',
      period: 'Oct 2024 – Sep 2025',
      products: [
        {
          name: 'mybuild.id',
          url: 'https://mybuild.id',
          logo: '/images/logos/mybuild.webp',
          desc: 'Construction cost estimation tool for calculating RAB (bills of quantities / construction budgets), synchronized with AHS (unit price analysis).'
        }
      ]
    },
    {
      company: 'PT. Kotak Putih Indonesia',
      brand: 'Whitebox',
      companyUrl: 'https://whitebox.id',
      logo: '/images/logos/whitebox.webp',
      role: 'Backend Developer',
      type: 'Full-time',
      period: 'Mar 2024 – Sep 2024',
      note: 'Continuing as a freelancer to date',
      products: [
        { name: 'pla-to.com', url: 'https://pla-to.com', logo: '/images/logos/pla-to.webp', desc: 'Indonesia-based LMS (Learning Management System) platform.' },
        { name: 'pesen.id', url: 'https://pesen.id', logo: '/images/logos/pesen.webp', desc: 'POS and ordering system for F&B businesses.' },
        { name: 'BTN Survey', logo: '/images/logos/btn.webp', desc: 'Internal survey platform for Bank BTN, in partnership with MarkPlus.' },
        { name: 'Organic TikTok Marketing', desc: 'Organic TikTok marketing work.' }
      ]
    },
    {
      company: 'PT. Kotak Putih Indonesia',
      brand: 'Whitebox',
      companyUrl: 'https://whitebox.id',
      logo: '/images/logos/whitebox.webp',
      role: 'Backend Developer Intern',
      type: 'Internship',
      period: 'Dec 2023 – Feb 2024',
      products: [
        { name: 'pla-to.com', url: 'https://pla-to.com', logo: '/images/logos/pla-to.webp', desc: 'Indonesia-based LMS (Learning Management System) platform.' },
        { name: 'pesen.id', url: 'https://pesen.id', logo: '/images/logos/pesen.webp', desc: 'POS and ordering system for F&B businesses.' }
      ]
    }
  ] as CareerRole[],

  projects: [
    {
      id: 'niagacenter',
      name: 'NiagaCenter',
      url: 'https://niagacenter.com',
      domain: 'niagacenter.com',
      role: 'Founder & builder',
      tagline: 'Multi-product tech startup',
      description:
        'A multi-product tech startup I founded and build myself, running several SaaS products for Indonesian businesses.',
      highlights: [
        'Home for my SaaS products, including pesen.app and NiagaChat',
        'Built for Indonesian businesses',
        'Product, engineering and infrastructure owned end to end'
      ],
      stack: ['TypeScript', 'Docker', 'Self-hosted', 'CI/CD']
    },
    {
      id: 'pesen-app',
      name: 'pesen.app',
      url: 'https://pesen.app',
      domain: 'pesen.app',
      role: 'Founder & fullstack developer',
      tagline: 'Multi-tenant online ordering for F&B',
      description:
        'A multi-tenant online ordering platform for food & beverage businesses, with QRIS payments and a subdomain for every tenant.',
      highlights: [
        'Multi-tenant architecture with per-tenant subdomains',
        'QRIS payments built in',
        'Online ordering flow for F&B outlets'
      ],
      stack: ['Next.js', 'React', 'PostgreSQL', 'Supabase', 'Drizzle ORM', 'Redis', 'Tailwind CSS']
    },
    {
      id: 'niagachat',
      name: 'NiagaChat',
      url: 'https://niagachat.com',
      domain: 'niagachat.com',
      role: 'Founder & fullstack developer',
      tagline: 'AI-powered WhatsApp automation SaaS',
      description:
        'An AI-powered WhatsApp automation SaaS that runs on my own self-hosted infrastructure.',
      highlights: [
        'AI agents that reply on WhatsApp',
        'Runs on self-hosted infrastructure',
        'WhatsApp gateway integration'
      ],
      stack: ['TypeScript', 'WhatsApp Gateway', 'AI', 'Docker', 'Self-hosted']
    }
  ] as PersonalProject[],

  contact: {
    email: 'muhammadnasrulloh.id@gmail.com',
    whatsappDisplay: '+62 812-3234-0020',
    whatsappUrl: 'https://wa.me/6281232340020',
    github: 'https://github.com/an-ace',
    linkedin: 'https://linkedin.com/in/an-ace',
    portfolio: [
      { label: 'an-ace.github.io', url: 'https://an-ace.github.io' },
      { label: 'niagacenter.com', url: 'https://niagacenter.com' }
    ] as ProfileLink[]
  }
}

/**
 * Iconify icon names for tech stack, integration and project stack items
 * (rendered via @nuxt/icon on /about and /projects). Prefer the "SVG Logos"
 * set (logos:); other sets only fill in brands that set does not have.
 * Items without an entry render as plain text.
 */
export const SKILL_ICONS: Record<string, string> = {
  // Languages
  TypeScript: 'logos:typescript-icon',
  JavaScript: 'logos:javascript',
  Go: 'logos:go',
  SQL: 'vscode-icons:file-type-sql',
  // Frontend
  'Next.js': 'logos:nextjs-icon',
  React: 'logos:react',
  Nuxt: 'logos:nuxt-icon',
  Vue: 'logos:vue',
  'Tailwind CSS': 'logos:tailwindcss-icon',
  'Framer Motion': 'devicon:framermotion',
  // Backend & runtime
  'Node.js': 'logos:nodejs-icon',
  Bun: 'logos:bun',
  NestJS: 'logos:nestjs',
  Webhooks: 'logos:webhooks',
  'Better Auth': 'thesvg-color:better-auth-light',
  // Databases & ORM
  PostgreSQL: 'logos:postgresql',
  Supabase: 'logos:supabase-icon',
  MySQL: 'logos:mysql-icon',
  MongoDB: 'logos:mongodb-icon',
  Redis: 'logos:redis',
  'Drizzle ORM': 'logos:drizzle-orm-icon',
  // DevOps & cloud
  Docker: 'logos:docker-icon',
  Kubernetes: 'logos:kubernetes',
  Nginx: 'logos:nginx',
  Dokploy: 'logos:dokploy',
  'Linux VPS': 'logos:linux-tux',
  Vercel: 'logos:vercel-icon',
  'GitHub Actions': 'logos:github-actions',
  // Version control
  Git: 'logos:git-icon',
  SVN: 'logos:subversion',
  GitHub: 'logos:github-icon',
  // Integrations
  'WhatsApp Business API (Official)': 'logos:whatsapp-icon',
  'WhatsApp Gateway': 'logos:whatsapp-icon',
  QRIS: 'thesvg-color:qris',
  Xendit: 'thesvg-color:xendit',
  Stripe: 'simple-icons:stripe',
  PayPal: 'logos:paypal',
  n8n: 'logos:n8n-icon'
}

export const PAGE_NAV = [
  { label: 'About', to: '/about' },
  { label: 'Career', to: '/career' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' }
]
