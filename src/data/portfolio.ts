export interface ToolBullet {
  title: string;
  detail: string;
}

export interface ToolSection {
  label: string;
  text: string;
  bullets?: ToolBullet[];
  codeSnippet?: {
    label?: string;
    code: string;
  };
}

export interface CommunityTool {
  slug: string;
  eyebrow: string;
  name: string;
  schemaName?: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string;
  summary: string;
  publishedAt: string;
  datePublished?: string;
  softwareVersion?: string;
  operatingSystem?: string;
  codeRepository?: string;
  schemaDescription?: string;
  schemaKeywords?: string;
  isFree?: boolean;
  command: string;
  draft?: boolean;
  tags: string[];
  sections: ToolSection[];
  links: { label: string; href: string; primary?: boolean }[];
  relatedPost?: { label: string; href: string };
}

export interface Project {
  slug: string;
  eyebrow: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  stack: string[];
  featured?: boolean;
  visualTheme: 'indigo' | 'emerald' | 'amber' | 'slate';
  visualType: 'workspace' | 'telemetry' | 'design-system' | 'audio';
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    highlights: string[];
  };
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Ankit',
  fullName: 'Ankit Hadiyal',
  /** Replace with your production domain before deploying (used for canonical URLs, sitemap & JSON-LD). */
  siteUrl: 'https://ankitt-29.github.io',
  /** Optional Google Search Console verification token (leave empty until verified in Search Console). */
  googleSiteVerification: '',
  role: 'Liferay and Java Developer',
  company: 'Aixtor Technologies',
  email: 'ankithadiyal91@gmail.com',
  seo: {
    title: 'Ankit Hadiyal | Liferay DXP and Java Portal Developer',
    description:
      'Ankit Hadiyal is a Liferay and Java developer. Free tools for Liferay client extensions and OSGi deployment, plus writing on Liferay development.'
  },
  hero: {
    eyebrow: '',
    headline: 'Enterprise Liferay portals, built cleanly from the inside out',
    subheadline:
      'I build Liferay portals and integrations in Java, and tools that take manual steps out of Liferay development.',
    primaryCta: 'See my work',
    secondaryCta: 'Get in touch'
  },
  toolsSection: {
    eyebrow: 'Work',
    heading: 'Tools that take manual steps out of Liferay development.',
    subheadline:
      'I build these from friction I kept running into while developing for Liferay. Each one is packaged so another developer can use it with one command.',
    seoTitle: 'Free Liferay Development Tools & CLIs | Ankit Hadiyal',
    seoDescription:
      'Free CLI tools, Gradle plugins, and client extensions built by Ankit Hadiyal to automate Liferay DXP development, hot reload, and OSGi deploys.'
  },
  workSection: {
    eyebrow: 'Case Studies',
    heading: 'Client & engineering case studies.',
    subheadline: 'Detailed project breakdowns and architectural decisions.'
  },
  blogSection: {
    eyebrow: 'Writing',
    homeHeading: 'Notes from the field.',
    homeSubheadline:
      'Architecture guides and practical notes on modern Liferay DXP.',
    pageTitle: 'Writing',
    seoTitle: 'Liferay DXP & Java Engineering Blog | Ankit Hadiyal',
    pageDescription:
      'Practical engineering notes and technical guides on Liferay DXP, Java integrations, OSGi deployment, and client extensions written by Ankit Hadiyal.'
  },
  aboutSection: {
    eyebrow: 'About',
    lead: 'Good engineering makes the complex feel predictable.',
    body: [
      'I work closely with teams on client delivery, turning complex business and integration requirements into software that holds up in production.',
      'My focus stays on keeping systems straightforward to understand, easy to maintain, and thoughtful for the people using them. When I figure out something useful on a project, I like writing it down clearly for other developers.'
    ]
  },
  skillsSection: {
    eyebrow: 'Skills',
    heading: 'Where I am most effective.'
  },
  experienceSection: {
    eyebrow: 'Experience',
    heading: 'Where I have worked.'
  },
  contactSection: {
    eyebrow: 'Contact',
    heading: 'Get in touch.',
    subheadline:
      'Hiring for a Liferay or Java role, working through an integration problem, or using one of my tools? Send me an email.',
    primaryCta: 'Email me'
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/ankitt-29' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ankit-hadiyal' }
  ] as SocialLink[],
  extraSameAs: [
    'https://plugins.gradle.org/u/ankithadiyal91',
    'https://www.npmjs.com/~ankit-hadiyal'
  ] as string[],
  navLinks: [
    { label: 'Work', href: '/#work' },
    { label: 'Blog', href: '/blog/' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Contact', href: '/#contact' }
  ]
};

export const communityTools: CommunityTool[] = [
  {
    slug: 'liferay-cx-hmr-setup',
    eyebrow: 'npm CLI · React client extensions',
    name: 'liferay-cx-hmr-setup',
    title: 'Instant hot reload for Liferay React client extensions',
    seoTitle: 'Liferay React Client Extension Hot Reload | Ankit Hadiyal',
    seoDescription:
      'Set up instant Vite Hot Module Replacement for Liferay React client extensions in one command, with automatic ports, CORS, and runtime externals.',
    keywords:
      'liferay-cx-hmr-setup, Liferay React Client Extensions, Vite HMR, Liferay DXP, npm CLI, hot reload',
    summary:
      'Configures Vite HMR, free ports, CORS, and Liferay runtime externals across your workspace in one command.',
    publishedAt: 'August 2026 · v1.0.4',
    datePublished: '2026-08-01',
    softwareVersion: '1.0.4',
    codeRepository: 'https://github.com/ankitt-29/liferay-cx-hmr-setup',
    isFree: true,
    command: 'npx liferay-cx-hmr-setup',
    tags: ['Liferay DXP', 'React client extensions', 'Vite HMR', 'npm CLI'],
    sections: [
      {
        label: 'The problem',
        text: "Editing a React client extension can mean a 20 to 30 second rebuild and redeploy. Liferay's documented dev setup avoids the redeploy, but React custom elements then reload the whole page instead of updating the component. Wiring up the fuller setup by hand takes ports, CORS and runtime imports, all done correctly."
      },
      {
        label: 'What it does',
        text: "One command scans your workspace for Vite-based client extensions, assigns free ports, generates the dev configuration, enables CORS, and keeps Liferay's own imports out of the Vite bundle. Your production files are untouched."
      },
      {
        label: 'The result',
        text: 'Changes should appear on the page in well under a second, and style edits apply without a reload.'
      }
    ],
    links: [
      {
        label: 'Read the write-up on liferay.dev',
        href: 'https://liferay.dev/b/no-more-rebuild-and-redeploy-instant-hot-reload-for-liferay-react-client-extensions',
        primary: true
      },
      {
        label: 'npm package',
        href: 'https://www.npmjs.com/package/liferay-cx-hmr-setup'
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/ankitt-29/liferay-cx-hmr-setup'
      }
    ],
    relatedPost: {
      label: 'Turning Repetitive Liferay Friction Into One-Command Tools',
      href: '/blog/turning-repetitive-liferay-friction-into-one-command-tools/'
    }
  },
  {
    slug: 'liferay-ordered-deploy',
    eyebrow: 'Gradle plugin · OSGi',
    name: 'io.github.ankitt-29.deploy-ordered',
    title: 'Deploy Liferay OSGi modules in dependency order',
    seoTitle: 'Auto-Ordered Liferay OSGi Deployment Plugin | Ankit Hadiyal',
    seoDescription:
      'Free Gradle plugin for Liferay DXP that maps OSGi module dependencies, deploys bundles in ordered waves, and verifies status via the Gogo shell.',
    keywords:
      'liferay-ordered-deploy, Liferay OSGi, Gradle plugin, deployOrdered, Gogo shell, Liferay DXP',
    summary:
      'Maps OSGi module dependencies, deploys in waves, and checks bundle state via the Gogo shell.',
    publishedAt: 'July 2026 · v1.0.2',
    datePublished: '2026-07-06',
    softwareVersion: '1.0.2',
    codeRepository: 'https://github.com/ankitt-29/liferay-ordered-deploy',
    isFree: true,
    command: './gradlew deployOrdered',
    tags: ['Liferay OSGi', 'Gradle plugin', 'Gogo shell'],
    sections: [
      {
        label: 'The problem',
        text: 'When you deploy many modules at once, a module can start before the module it depends on is active, and the deploy fails.'
      },
      {
        label: 'What it does',
        text: 'The plugin maps the dependencies between your workspace modules and deploys them in waves. Before it starts the next wave, it checks through the Gogo shell that each bundle is active, or resolved for fragments.'
      },
      {
        label: 'Setup and limits',
        text: "Enable the Gogo shell and set your Liferay home directory in your Gradle properties. It does not support Gradle's configuration cache.",
        codeSnippet: {
          label: 'build.gradle',
          code: "plugins {\n  id 'io.github.ankitt-29.deploy-ordered' version '1.0.2'\n}"
        }
      }
    ],
    links: [
      {
        label: 'Read the write-up on liferay.dev',
        href: 'https://liferay.dev/b/no-more-guesswork-deploy-your-liferay-osgi-modules-in-the-right-order-automatically',
        primary: true
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/ankitt-29/liferay-ordered-deploy'
      },
      {
        label: 'Gradle Plugin Portal',
        href: 'https://plugins.gradle.org/plugin/io.github.ankitt-29.deploy-ordered'
      }
    ],
    relatedPost: {
      label: 'Turning Repetitive Liferay Friction Into One-Command Tools',
      href: '/blog/turning-repetitive-liferay-friction-into-one-command-tools/'
    }
  },
  {
    slug: 'liferay-design-storybook',
    draft: true,
    eyebrow: 'Client extension · React & Liferay DXP',
    name: 'liferay-design-storybook',
    schemaName: 'Liferay Design Storybook',
    title: 'Preview Liferay fragments and compare Style Books live',
    seoTitle: 'Liferay Design Storybook & Style Book QA | Ankit Hadiyal',
    seoDescription:
      'Liferay DXP 2026.Q4 client extension to preview Page Fragments in isolation, test live configs, compare Style Books side by side, and check WCAG contrast.',
    keywords:
      'Liferay Design Storybook, Liferay DXP 2026.Q4, Liferay Page Fragments, Liferay Style Books, Liferay Client Extensions, headless-admin-fragment, LPD-39244, WCAG contrast checker, Liferay Design Libraries',
    summary:
      'Renders Page Fragments in isolation, tests configuration controls, compares Style Books, and checks WCAG contrast.',
    publishedAt: 'December 2026 · v1.0.0',
    datePublished: '2026-12-09',
    softwareVersion: '1.0.0',
    operatingSystem: 'Liferay DXP 2026.Q4+',
    codeRepository: 'https://github.com/ankitt-29/liferay-design-storybook',
    schemaDescription:
      'A Liferay DXP 2026.Q4 React custom element client extension that renders Page Fragments in isolation, tests configuration controls, compares Style Books side by side, and checks WCAG 2.1 contrast.',
    schemaKeywords:
      'Liferay DXP, Client Extensions, Page Fragments, Style Books, headless-admin-fragment, React, WCAG',
    isFree: true,
    command: './gradlew deploy',
    tags: [
      'Liferay DXP 2026.Q4',
      'Client extensions',
      'Page Fragments',
      'Style Books',
      'Headless APIs',
      'React'
    ],
    sections: [
      {
        label: 'The problem',
        text: 'Testing how a Liferay Page Fragment behaves across themes and screen sizes usually means creating dummy content pages, dropping fragments onto a canvas, editing fields, and switching Style Books one by one. When multiple Style Books exist, such as light, dark, or multi-brand themes, spotting layout breaks or low-contrast text takes slow manual checking.'
      },
      {
        label: 'What it does',
        text: "Packaged as a single-ZIP Custom Element Client Extension (<liferay-design-storybook>), the widget connects directly to Liferay's Headless Fragment, Site, and Asset Library APIs using the logged-in user's session via Liferay.Util.fetch():",
        bullets: [
          {
            title: 'Catalog & search',
            detail:
              'Lists Fragment Sets and Fragments by site scope with approval status badges (Approved or Draft).'
          },
          {
            title: 'Isolated sandbox preview',
            detail:
              'Renders fragment HTML, CSS, and scoped fragmentElement JavaScript inside a sandboxed iframe so component styles never leak onto the host page.'
          },
          {
            title: 'Live configuration controls',
            detail:
              'Parses configuration.json fieldSets into interactive inputs so teams can test copy and settings without modifying saved fragments or pages.'
          },
          {
            title: 'Responsive & multi-theme comparison',
            detail:
              'Switches between Mobile, Tablet, and Desktop viewports, compares all available Style Books side by side, and calculates WCAG 2.1 AA/AAA readability contrast scores in real time.'
          }
        ]
      },
      {
        label: 'The result',
        text: 'Designers, QA engineers, and site editors get a read-only visual showroom to verify fragments, test edge-case content, and catch Style Book contrast issues before publishing changes to live pages.'
      },
      {
        label: 'Setup and limits',
        text: "Requires Liferay DXP 2026.Q4+ with the Fragment Management API release feature flag (LPD-39244) enabled. Because Liferay's headless-admin-fragment API currently supports Site scopes (such as Guest) and does not yet expose fragment payloads for Design Library scopes (LPD-57283), fragments must be loaded from a Site scope."
      }
    ],
    links: [
      {
        label: 'Read the write-up on liferay.dev',
        href: 'https://liferay.dev/b/building-a-design-storybook-for-liferay-fragments-and-style-books',
        primary: true
      },
      {
        label: 'Source on GitHub',
        href: 'https://github.com/ankitt-29/liferay-design-storybook'
      }
    ]
  }
];

export function getPublishedTools(): CommunityTool[] {
  return communityTools.filter((tool) => !tool.draft);
}

export function getPersonSameAs(): string[] {
  return [...siteConfig.socials.map((s) => s.href), ...siteConfig.extraSameAs];
}

/**
 * Add real, anonymised client/engineering case studies here when ready.
 * When populated, the Selected Work section and /work/[slug] routes appear automatically.
 */
export const projects: Project[] = [];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Traditional Liferay',
    description:
      'Building modular backend extensions and portal customizations inside Liferay’s OSGi architecture.',
    items: ['Java', 'OSGi modules', 'Portal customization', 'Gradle workspaces']
  },
  {
    title: 'Modern Liferay',
    description:
      'Decoupled frontend experiences and extensions built around Liferay’s themeless, upgrade-friendly approach.',
    items: ['Client extensions', 'Themeless architecture', 'Liferay Objects', 'Headless APIs', 'React']
  }
];

export const experience: ExperienceItem[] = [
  {
    role: 'Associate Consultant',
    company: 'Aixtor Technologies',
    period: 'July 2025 to present',
    summary:
      'Building client projects on modern Liferay, working with client extensions, themeless architecture, Liferay Objects, headless APIs, and third-party integrations.'
  },
  {
    role: 'Software Engineer',
    company: 'Stockfish Technology',
    period: 'June 2023 to July 2025',
    summary:
      'Where my Liferay work began, building extensively across OSGi development, portal customization, custom themes, hooks, content, and API integrations.'
  }
];
