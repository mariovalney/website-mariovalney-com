import type { SiteContent } from '@/content/types'

/**
 * English copy. Not a machine translation of pt-BR: the same facts, written to read naturally,
 * with the same rule that every number has a link where it can be checked.
 */
export const en: SiteContent = {
  locale: 'en',

  meta: {
    title: 'Mário Valney | Corporate systems, integrations and AI',
    description:
      'Founder and CTO. I implement, customize and integrate corporate systems: ERP, CRM, internal wikis and AI. About 15 years of development experience.',
  },

  hero: {
    name: 'Mário Valney',
    role: 'Founder and CTO',
    tagline:
      'I implement, customize and integrate corporate systems: ERP, CRM, internal wikis and AI.',
  },

  about: {
    id: 'about',
    heading: 'About',
    paragraphs: [
      'I have about 15 years of development experience. I have spent the last five on corporate solutions, including leading a projects and processes department.',
      'I currently work on an ecosystem with ERP, CRM and an internal wiki for a marketing and advertising company. I implement and customize these systems, build the integrations and automations between them, and connect them to AI assistants through MCP (Model Context Protocol).',
      'I take cost into account in technical decisions. To do that better, I studied strategic IT management at FGV, PMI-aligned project management, and financial mathematics, accounting and economic feasibility analysis at Saint Paul.',
      'I still write code. I have contributed to WordPress since 2012, and I am taking a postgraduate degree in software engineering for applied AI.',
      'I am also a private pilot.',
    ],
  },

  cases: {
    id: 'projects',
    heading: 'Projects',
    labels: { problem: 'Problem', solution: 'What I did', outcome: 'What changed' },
    entries: [
      {
        period: '2026',
        title: 'Single sign-on and an API for the ecosystem',
        problem:
          'Every internal application had to handle sign-in, password recovery and permissions on its own.',
        solution:
          'I designed an SSO on the OAuth 2.0 authorization code flow and an admin API with permissions per application, agency and client. Each endpoint is documented in the wiki, in sync with the code, and a Next.js package implements the sign-in for new applications.',
        outcome:
          'A new application joins the ecosystem by consuming a documented contract, without reimplementing authentication.',
        tags: ['SSO', 'OAuth 2.0', 'APIs', 'Next.js', 'Documentation'],
      },
      {
        period: '2026',
        title: 'Company data and systems in Claude through MCP',
        problem:
          'Audience, population and out-of-home media data lived in the data lake, within reach of whoever writes SQL.',
        solution:
          'I connected the data lake, the wiki, the task manager and monitoring to Claude as MCP connectors, along with tools to notify people on Teams and send documents for signature. The data lake tools are n8n workflows behind an authentication proxy, written to a naming and description standard I documented so Claude picks the right one.',
        outcome:
          'People who do not code ask Claude in plain language and get answers from the official data, with the data dictionary defining what each column means.',
        tags: ['MCP', 'Claude', 'n8n', 'PostgreSQL', 'Data lake'],
      },
      {
        period: '2026',
        title: 'Software development with AI agents',
        problem:
          'AI agents write code faster than anyone can review it, and without project instructions they repeat the same mistakes.',
        solution:
          'I wrote a skill that audits a repository and builds the instruction layer for Claude Code (CLAUDE.md, conventions and per-project skills), and a VS Code extension to approve or reject each change an agent made, apart from what is staged in git.',
        outcome:
          'Repositories carry their own rules for the agent, and what it changed is reviewed change by change before the commit.',
        tags: ['Claude Code', 'AI agents', 'Skills', 'VS Code', 'TypeScript'],
      },
    ],
  },

  experience: {
    id: 'experience',
    heading: 'Experience',
    entries: [
      {
        period: 'Jul 2026 to now',
        title: 'Founder and CTO',
        description: [
          'I implement, customize and develop solutions in an ecosystem with ERP, CRM and an internal wiki. I also handle the integrations between these systems, automations, software development workflows and access for AI assistants through MCP.',
        ],
        tags: ['ERP', 'CRM', 'Integrations', 'Automation', 'AI', 'MCP'],
      },
      {
        period: 'Oct 2021 - Jul 2026',
        title: 'IT Manager',
        company: 'Securitization company',
        description: [
          'Responsible for IT operations, the development team and the projects and processes department, in São Paulo, for almost five years.',
        ],
        tags: [
          'Team leadership',
          'IT operations',
          'Project management',
          'Software development',
          'AI',
        ],
      },
      {
        period: 'Sep 2016 - Sep 2021',
        title: 'Vizir Software Studio',
        roles: [
          { role: 'Project Manager', period: 'May 2020 - Sep 2021' },
          { role: 'Software Engineer', period: 'Sep 2016 - May 2020' },
        ],
        description: [
          'I managed two to three development teams at once and was responsible for scope, schedule and budget. I was also product owner, refining and discovering features with the client.',
          'Before that, almost four years as a full-stack developer with Docker, AWS, Terraform, Magento and WordPress, in Java, PHP, TypeScript, JavaScript and Ruby.',
          'Clients included Avon (Natura &Co), Onyx Card and Grupo JCPM.',
        ],
        tags: [
          'Project management',
          'Product owner',
          'Agile',
          'PHP',
          'TypeScript',
          'AWS',
          'Docker',
        ],
      },
      {
        period: 'Jul 2013 - Jun 2015',
        title: 'Front-End Developer',
        company: 'O POVO',
        description: ["Front-end for the media group's digital products, in Fortaleza."],
        tags: ['Front-end', 'JavaScript', 'CSS'],
      },
      {
        period: 'Feb 2008 - Jan 2012',
        title: 'Aviator Cadet',
        company: 'Brazilian Air Force',
        description: ['Four years of training, in Barbacena and Pirassununga, as element leader.'],
        tags: ['Aviation', 'Leadership'],
      },
    ],
  },

  projects: {
    id: 'open-source',
    heading: 'Open Source',
    entries: [
      {
        name: 'Agent Code Review',
        description:
          'A VS Code extension to approve or reject, one by one, the changes an AI agent made to the code, apart from what is staged in git. It works with any agent, because it compares the files with the last commit.',
        url: 'https://github.com/mariovalney/vscode-agent-code-review',
        tags: ['AI agents', 'VS Code', 'TypeScript'],
      },
      {
        name: 'Outlook Attachments MCP',
        metric: '21 tools',
        description:
          'A remote, multi-user MCP server for Microsoft 365, derived from outlook-assistant. Each person signs in with their own Microsoft account and Claude reads email, attachments, calendar and contacts through Microsoft Graph, with nothing stored on the server.',
        url: 'https://github.com/mariovalney/outlook-attachments-mcp',
        tags: ['MCP', 'OAuth', 'Microsoft Graph'],
      },
      {
        name: 'CF7 to Webhook',
        metric: '30,000 active installs',
        description:
          'Sends Contact Form 7 submissions to any webhook, including Zapier and similar services. Published in the official WordPress plugin directory, with 53 reviews, all five stars.',
        url: 'https://wordpress.org/plugins/cf7-to-zapier/',
        tags: ['WordPress', 'PHP'],
      },
      {
        name: 'WordPress core',
        metric: '4 releases',
        description:
          'Code merged into core and credited in 4.7, 4.9, 5.1 and 5.5. Alongside it, translation, support and WordCamp talks since 2012.',
        url: 'https://profiles.wordpress.org/mariovalney/',
        tags: ['Open source', 'WordPress'],
      },
    ],
  },

  privacy: {
    meta: {
      title: 'Privacy Policy · Mário Valney',
      description:
        'What this site collects: aggregate audience numbers through Plausible, no cookies, and only the data a sign-in actually needs.',
    },
    linkLabel: 'Privacy',
    heading: 'Privacy Policy',
    updated: 'Last updated in September 2026',
    intro: [
      'This site is static: no database, no session, no account required to read it. Browsing still produces some data, and this page says what that data is, why it exists and what you can ask about it.',
      'It covers mariovalney.com and the projects I publish under this domain. Where a project has rules of its own, they live on that project page and take precedence over this one.',
    ],
    sections: [
      {
        heading: 'Who handles the data',
        paragraphs: [
          'Mário Valney, as an individual, responsible for this site and for the projects published on it. Requests about personal data go to the address at the end of this page.',
        ],
      },
      {
        heading: 'What browsing collects',
        paragraphs: [
          'Audience measurement only, in aggregate numbers. None of it identifies you individually and there is no visitor profile.',
        ],
        items: [
          'The address requested and the time of the request',
          'Where the visit came from, meaning the site or the search that led here',
          'Country, derived from the IP address at the time of the request',
          'Device type, operating system and browser',
        ],
      },
      {
        heading: 'Analytics',
        paragraphs: [
          'Measurement runs on Plausible Analytics, on an instance I host myself. The numbers stay with me and go to no ad network and no data broker.',
          'Plausible writes no cookies and builds no persistent visitor identifier. The IP address is used only to derive the country and is not stored.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'This site writes no cookies of its own and none from third parties, which is why there is no consent banner: there is nothing to consent to. If a project published here needs a cookie, it will be the one strictly required to keep you signed in, and it will be described on that project page.',
        ],
      },
      {
        heading: 'Sign-in and accounts',
        paragraphs: [
          'Not every project has a sign-in. Where one does, I collect only what it takes to authenticate you and reach you: usually the email address and the name, received from the identity provider when you choose to sign in with Google.',
          'Your password never passes through me, and the access requested from the provider stops at the basic profile and the email address. Contacts, files and calendars stay out of it.',
        ],
      },
      {
        heading: 'Why the data is handled',
        paragraphs: [
          'Aggregate audience numbers exist so I can tell what gets read and what needs work, on the legitimate interest basis of the Brazilian data protection law (LGPD).',
          'Sign-in data exists to create and keep your account, on the performance of contract basis, and to meet legal obligations where they apply.',
        ],
      },
      {
        heading: 'Sharing',
        paragraphs: [
          'I do not sell, rent or trade personal data. Sharing is limited to the providers that keep the operation running, such as hosting and the identity provider, and to authorities under a legal order.',
        ],
      },
      {
        heading: 'How long data is kept',
        paragraphs: [
          'Aggregate statistics are kept while they are still useful for comparing periods. Account data lasts as long as the account and is deleted afterwards, except for what the law requires me to keep.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'The LGPD grants confirmation of processing, access, correction, anonymisation, portability, deletion and withdrawal of consent. To exercise any of them, write to the address below. I answer within 15 days.',
        ],
      },
      {
        heading: 'Security',
        paragraphs: [
          'The site is served over HTTPS only. Where there is a sign-in, authentication stays with the identity provider, which is what keeps passwords from being stored here.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'This policy can change. The date at the top is the last revision, and the full history of the changes is public in the repository of this site.',
        ],
      },
    ],
    contact: {
      heading: 'Contact',
      paragraph: 'Questions, requests about your data, or a correction to this page:',
      email: 'mariovalney@gmail.com',
    },
    backLabel: 'Back to the home page',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/mariovalney', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mariovalney/', icon: 'linkedin' },
  ],

  contact: {
    label: 'Email:',
    email: 'contato@mariovalney.com',
  },

  ui: {
    navLabel: 'Page sections',
    skipToContent: 'Skip to content',
    languageSwitch: 'Ler esta página em português',
  },
}
