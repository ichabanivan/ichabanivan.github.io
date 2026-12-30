export type LogoKey = 'fiverr' | 'auto1' | 'intelliceed' | 'brightgrove' | 'alevel';

export type DocumentKey =
  | 'efset2026'
  | 'efset2024'
  | 'claudePlatform101'
  | 'claudeCode101'
  | 'claudeBuildAnMcpServer'
  | 'claudeCodeInAction'
  | 'claudeCowork'
  | 'claudeTag'
  | 'claude101'
  | 'reactOneRoadmap'
  | 'javascriptOneRoadmap'
  | 'htmlCss'
  | 'javascript'
  | 'php'
  | 'masterComputerScience'
  | 'masterOilGas'
  | 'bachelorMining';

export interface DateLabel {
  label: string;
  iso?: string;
}

export interface Project {
  name: string;
  client?: string;
  description: string;
  highlights?: string[];
  tech?: string[];
}

export interface Position {
  title: string;
  client?: { name: string; logo?: LogoKey };
  start: Required<DateLabel>;
  end: DateLabel;
  summary?: string;
  highlights: string[];
  projects?: Project[];
  tech?: string[];
}

export interface Employer {
  company: string;
  logo?: LogoKey;
  location: string;
  description: string;
  positions: [Position, ...Position[]];
}

export const profile = {
  name: 'Ivan Chaban',
  firstName: 'Ivan',
  lastName: 'Chaban',
  title: 'Senior Software Engineer',
  location: 'Poznań, Poland',
  email: 'ichaban.ivan+website@gmail.com',
  phone: null as string | null,
  linkedin: 'https://www.linkedin.com/in/ivanchaban/',
  github: 'https://github.com/ichabanivan',
  cvPdf:
    'https://docs.google.com/document/d/1XkEH-ybTftkyrVub9KF3JlhsWP-gRbVZIB-kLW6dLJw/export?format=pdf',
  cvFullPdf:
    'https://docs.google.com/document/d/1SkSYi_z-hqm974WlEn7rdB6q0jbXoF9MkaCRSqf_Z2E/export?format=pdf',
  telegram: 'https://t.me/ichabanivan',
  stack: ['React', 'TypeScript', 'Node.js', 'NestJS', 'Next.js'],
  address: { locality: 'Poznań', countryCode: 'PL' },
  contactNote: 'The fastest way to reach me is email',
  summary: [
    'Senior Software Engineer with 10+ years of experience building scalable web and mobile products with React, TypeScript, Node.js and React Native. Delivers product features end-to-end, from architecture and implementation to A/B testing and production monitoring, with a focus on measurable business impact. Experienced team lead and mentor who has led frontend teams, owned architecture across multiple applications and built products from scratch.',
  ],
};

export const marquee = [
  'React',
  'TypeScript',
  'Node.js',
  'NestJS',
  'Next.js',
  'React Native',
  'GraphQL',
  'Micro-Frontends',
  'GSAP',
];

export interface SkillGroup {
  group: string;
  items: string[];
  shortItems?: string[];
  shortGroup?: string;
  printHidden?: true;
}

const skillGroup = (definition: {
  group: string;
  items: readonly string[];
  shortItems?: readonly string[];
  shortGroup?: string;
  printHidden?: true;
}): SkillGroup => ({
  ...definition,
  items: [...definition.items],
  shortItems: definition.shortItems && [...definition.shortItems],
});

export const skills: SkillGroup[] = [
  skillGroup({
    group: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Dart'],
    shortItems: ['JavaScript', 'TypeScript', 'Dart'],
  }),
  skillGroup({
    group: 'Frameworks & Runtimes',
    items: [
      'React',
      'Next.js (SSR/CSR)',
      'React Native',
      'Node.js',
      'NestJS',
      'GraphQL',
      'Angular',
      'Astro',
      'Flutter',
    ],
    shortItems: [
      'React',
      'Next.js (SSR/CSR)',
      'React Native',
      'Node.js',
      'NestJS',
      'GraphQL',
      'Angular',
      'Astro',
      'Flutter',
    ],
  }),
  skillGroup({
    group: 'React & JavaScript Libraries',
    items: [
      'Apollo Client',
      'TanStack Query (React Query)',
      'Redux',
      'Redux Toolkit',
      'Redux-Saga',
      'React DnD',
      'Reactstrap',
      'Ant Design',
      'MUI',
      'Formik',
      'React Hook Form',
      'Redux Form',
      'Zod',
      'Yup',
      'Recharts',
      'Draft.js',
      'i18next',
      'React Navigation',
      'React Native Reanimated',
      'Hermes',
      'GraphQL Code Generator',
      'WebSockets (STOMP, SockJS)',
      'GSAP',
      'Axios',
      'Lodash',
      'Moment',
      'jQuery',
      'Survey JS',
      'Form.io',
    ],
    shortItems: [
      'Redux Toolkit',
      'Redux-Saga',
      'TanStack Query (React Query)',
      'Apollo Client',
      'React Hook Form',
      'Zod',
      'Ant Design',
      'MUI',
      'Reactstrap',
      'i18next',
    ],
  }),
  skillGroup({
    group: 'Frontend Development & CSS Methodologies',
    items: [
      'CSS',
      'PostCSS',
      'SCSS',
      'Styled Components',
      'Emotion',
      'Tailwind CSS',
      'Bootstrap',
      'BEM',
      'OOCSS',
      'Material Design',
      'Mobile/Desktop-first markup',
      'HTML',
      'RTL layouts',
      'Responsive design',
    ],
    shortItems: [
      'HTML5',
      'CSS3',
      'SCSS',
      'Styled Components',
      'Tailwind CSS',
      'Bootstrap',
      'Material Design',
      'Responsive design',
      'Design Systems',
      'Micro-Frontends (MFE)',
    ],
  }),
  skillGroup({
    group: 'AI-Assisted Development',
    items: [
      'Claude',
      'Claude Code',
      'Cursor',
      'AI agents & subagents',
      'MCP (Model Context Protocol)',
      'Figma MCP',
      'Dev MCP',
    ],
    shortItems: ['Claude Code', 'Cursor', 'AI agents & subagents', 'MCP (Model Context Protocol)'],
  }),
  skillGroup({
    group: 'SEO & Web Performance',
    items: [
      'Technical SEO',
      'Google Search Console',
      'Google Analytics',
      'Core Web Vitals optimization (LCP, CLS, INP)',
      'Web performance metrics (FCP, TTFB, TBT)',
      'SSR for SEO',
      'Structured data (schema markup)',
      'Meta tags (React Helmet)',
      'Sitemaps',
    ],
    shortItems: ['Technical SEO', 'Core Web Vitals optimization (LCP, CLS, INP)', 'SSR for SEO'],
  }),
  skillGroup({
    group: 'Databases & Data Tools',
    items: [
      'MongoDB',
      'PostgreSQL',
      'SQLite',
      'Redis',
      'Athena (AWS)',
      'BigQuery',
      'Prisma',
      'Sequelize',
    ],
    shortItems: ['PostgreSQL', 'MongoDB', 'Redis', 'BigQuery', 'Prisma'],
  }),
  skillGroup({
    group: 'Testing & Build Tools',
    items: [
      'Jest',
      'Playwright',
      'Storybook',
      'Docker',
      'Kubernetes',
      'Helm',
      'Okteto',
      'npm',
      'pnpm',
      'Yarn',
      'Nx',
      'Vite',
      'Webpack',
      'Rollup',
      'Gulp',
      'Workbox (PWA)',
      'CircleCI',
      'Jenkins',
      'GitHub Actions',
    ],
    shortItems: [
      'Jest',
      'Playwright',
      'Unit & E2E Testing',
      'Storybook',
      'Docker',
      'Kubernetes',
      'npm',
      'pnpm',
      'Yarn',
      'Nx (monorepo)',
      'Vite',
      'Webpack',
      'Rollup',
      'CI/CD (CircleCI, Jenkins, GitHub Actions)',
    ],
  }),
  skillGroup({
    group: 'Monitoring, Logging & Analytics',
    items: [
      'Grafana',
      'Graphite',
      'Mixpanel',
      'BigQuery',
      'Google Analytics',
      'Google Tag Manager',
      'Google Publisher Tag (ads)',
      'Appcues',
      'Coralogix',
      'Groundcover',
      'Rollout',
      'A/B Testing',
      'VictorOps',
    ],
    shortItems: ['Grafana', 'Mixpanel', 'A/B Testing', 'Rollout', 'Groundcover', 'Coralogix'],
  }),
  skillGroup({
    group: 'APIs, Auth & Infrastructure',
    items: [
      'REST',
      'GraphQL',
      'Swagger / OpenAPI',
      'OAuth 2',
      'JWT',
      'Passport',
      'Consul',
      'AWS',
      'Google Cloud',
    ],
    shortItems: ['REST', 'GraphQL', 'Swagger / OpenAPI', 'OAuth 2', 'JWT', 'AWS'],
  }),
  skillGroup({
    group: 'Design & UI Tools',
    items: ['Figma', 'Zeplin', 'Storybook', 'Adobe Photoshop', 'InDesign'],
    shortItems: ['Figma'],
    shortGroup: 'Tools',
  }),
  skillGroup({
    group: 'Version Control & Collaboration Tools',
    items: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Asana', 'Monday'],
    shortItems: ['Git'],
    shortGroup: 'Tools',
    printHidden: true,
  }),
  skillGroup({
    group: 'Linters & Code Quality Tools',
    items: ['ESLint', 'Stylelint', 'Prettier'],
    printHidden: true,
  }),
  skillGroup({
    group: 'IDEs & Development Environments',
    items: ['IntelliJ IDEA', 'WebStorm', 'VS Code'],
    printHidden: true,
  }),
  skillGroup({
    group: 'Operating Systems',
    items: ['macOS', 'Windows', 'Linux'],
    printHidden: true,
  }),
  skillGroup({
    group: 'Soft Skills',
    items: [
      'Team Leadership',
      'Mentoring',
      'Cross-functional Collaboration',
      'Communication',
      'Ownership',
      'Problem Solving',
      'Code Review',
      'Technical Interviewing',
    ],
    shortItems: [
      'Team Leadership',
      'Mentoring',
      'Cross-functional Collaboration',
      'Communication',
      'Ownership',
      'Problem Solving',
      'Code Review',
      'Technical Interviewing',
    ],
  }),
];

export const shortSkills: SkillGroup[] = skills.reduce<SkillGroup[]>(
  (merged, { group, shortItems, shortGroup = group }) => {
    if (!shortItems) return merged;
    const existing = merged.find((entry) => entry.group === shortGroup);
    if (existing) existing.items.push(...shortItems);
    else merged.push({ group: shortGroup, items: [...shortItems] });
    return merged;
  },
  [],
);

export const experience: Employer[] = [
  {
    company: 'Fiverr',
    logo: 'fiverr',
    location: 'Tel Aviv, Israel, Remote',
    description:
      'Fiverr is a digital marketplace for freelance services where businesses hire independent freelancers worldwide. Its web applications handle millions of transactions.',
    positions: [
      {
        title: 'Senior Software Engineer',
        start: { label: 'July 2023', iso: '2023-07' },
        end: { label: 'Present' },
        highlights: [
          'Drove adoption of **AI-assisted development** across teams: integrated Cursor, then Claude Code and MCP servers into daily workflows, helped engineers adopt them, and authored multiple reusable Claude Code skills.',
          "Championed the company-wide **design system**: built shared reusable components, helped introduce the **Figma MCP (Figma-to-code)** workflow, and contributed to a **Context7-style documentation** server for the company's internal tools and libraries.",
          'Built the **user profile page** end-to-end: a shared React package embedded in multiple web applications, and a standalone SSR/CSR application with a Backend-for-Frontend (BFF) REST API that reads from the GraphQL federation.',
          'Iterated the user profile page through many **A/B tests** to a redesign that increased order value per user and first-time buyers.',
          'Built an **AI-driven recovery flow** in Inbox that re-engages buyers after an unsuccessful conversation by recommending a better-matched seller with a drafted message, increasing the share of buyers who start a new conversation.',
          'Built a **book publishing vertical** from scratch, a guided workflow that manages a whole book as one project, increasing cross-sell orders and shortening time-to-order.',
          'Delivered its animated questionnaire, project workspace with an **AI brief editor**, expert listings with search and filters, and machine translation integration.',
          'Built the new **categories navigation menu** in the site-wide global header and launched it behind an A/B test, improving first-time buyer acquisition.',
          'Ran **dozens of A/B tests** end-to-end (allocation, gradual rollouts, event tracking, guardrail metrics) and built self-serve **A/B test dashboards** with Claude Code and Google Apps Script on BigQuery: live allocation balance checks, KPI tracking by user segment.',
          'Led the frontend development of a new **subscription marketplace product** from scratch: product listings, sign-in and checkout, buyer and seller dashboards, and subscription management (renewal, cancellation, billing cycles), with type-safe GraphQL codegen and analytics event tracking.',
          'Built a shared **user account activation package** that standardized the confirm-email flow across the platform: reusable UI components, a client-side trigger API and a centralized update mechanism, so a single release updates hundreds of consumers across projects.',
          "Modernized the **gig page**, the marketplace's core purchase page: decoupled the purchase widgets (package cards, price breakdown, package comparison, payment drawer) from legacy Redux state into a standalone reusable package.",
          'Shipped the new gig page widgets behind a **gradual rollout** with the legacy UI removed, and migrated gig management to the latest internal framework.',
          "Improved developer experience and reliability: migrated the team's React and Node.js monorepos to **pnpm**, cutting build time by up to 20%, and maintained Kubernetes, Okteto and CircleCI environments.",
          'Migrated 25+ **Grafana dashboards** for real-time funnel and guardrail monitoring and provided round-the-clock on-call support for production services.',
          'Built and rolled out a **user intent questionnaire**, a step-by-step wizard with type-safe React Hook Form, Zod and TypeScript that captures user intent and routes buyers to the most relevant experience; released gradually and validated through A/B tests and copy experiments.',
          'Delivered **AI-driven matching features** that connect buyers with suitable sellers: a proposal page where sellers respond to AI-generated project briefs, a dynamic table of matching responses for buyers, an AI agent chat integration, and real-time Inbox notifications.',
          "Contributed to the team's redesign of the **authentication flow** (signup forms, Google One Tap, social login, email account activation, user questionnaire) with GDPR compliance, improving sign-in success, registrations and buyer spend.",
        ],
        tech: [
          'React',
          'TypeScript',
          'Next.js (SSR/CSR)',
          'Node.js',
          'NestJS',
          'GraphQL',
          'React Hook Form',
          'Zod',
          'Nx',
          'pnpm',
          'Storybook',
          'Jest',
          'Playwright',
          'Docker',
          'Kubernetes',
          'Okteto',
          'CircleCI',
          'Grafana',
          'Coralogix',
          'BigQuery',
          'Athena',
          'Mixpanel',
          'Figma',
          'Claude Code',
        ],
      },
    ],
  },
  {
    company: 'Auto1 Group',
    logo: 'auto1',
    location: 'Berlin, Germany, Remote',
    description:
      'Auto1 Group is a digital automotive platform for buying and selling used cars across multiple European markets.',
    positions: [
      {
        title: 'Senior Software Engineer',
        start: { label: 'December 2021', iso: '2021-12' },
        end: { label: 'July 2023', iso: '2023-07' },
        highlights: [
          'Built **Micro-Frontend (MFE)** applications with React and TypeScript to replace legacy systems.',
          'Planned and led the **Ant Design (Antd) migration** to the latest version across all frontend applications.',
          'Designed and delivered a **back-office application** for the administrative work of internal operations teams.',
          'Built and optimized **Jenkins CI/CD pipelines** for MFE applications.',
          'Upgraded multiple applications to the latest **Node.js** version.',
        ],
        tech: [
          'React',
          'TypeScript',
          'Node.js',
          'Micro-Frontends (MFE)',
          'Ant Design (Antd)',
          'GraphQL',
          'REST APIs',
          'Jenkins',
          'Docker',
        ],
      },
    ],
  },
  {
    company: 'Intelliceed Inc.',
    logo: 'intelliceed',
    location: 'Kharkiv, Ukraine, On-site',
    description:
      'Intelliceed Inc. is a software development company working in outsourcing and outstaffing models, delivering web and mobile projects for international clients.',
    positions: [
      {
        title: 'Team Lead',
        start: { label: 'May 2021', iso: '2021-05' },
        end: { label: 'December 2021', iso: '2021-12' },
        summary:
          'Frontend team leadership across multiple client projects, covering hiring, code quality and mentoring.',
        highlights: [
          'Led the frontend team across multiple client projects, owning delivery, architecture and code quality.',
          'Created and open-sourced redux-saga-controller, a TypeScript library for Redux Saga state management, published on npm.',
          "Built the company's React + TypeScript boilerplate used to bootstrap new projects.",
          'Reviewed code, mentored junior and mid-level developers, and ran technical interviews.',
        ],
        tech: ['TypeScript', 'React', 'React Native'],
      },
      {
        title: 'Senior Software Engineer',
        start: { label: 'January 2020', iso: '2020-01' },
        end: { label: 'May 2021', iso: '2021-05' },
        summary:
          'Client projects across web and mobile: an event-management CRM, a healthcare platform and motorsport timing software, built with React, React Native and Flutter.',
        highlights: [],
        projects: [
          {
            name: 'Event Management CRM',
            description:
              'CRM for managing sales and production workflows for textile and paper print products, with admin areas for customer communications, deals and feedback. Also covers event management: public events, digital tickets, and real-time ticket validation and check-in through a React Native app.',
            tech: [
              'React',
              'React Native',
              'Apollo Client',
              'GraphQL',
              'Formik',
              'Yup',
              'i18next',
              'Recharts',
              'Reactstrap',
              'React Beautiful DnD',
              'Jest',
              'GitLab',
            ],
            highlights: [
              'As the **sole frontend engineer**, built all client applications end-to-end: a **multi-tenant React back office**, a public events web app and a React Native ticket app.',
              'Built the **production** module: an order pipeline with a status workflow, price and markup calculators, product configuration (assortments, sizes, colors), file uploads with history and delivery tracking.',
              'Built the **sponsoring** module: campaign management with a searchable locations tree, budget and spend tracking, and sponsor self-registration.',
              'Implemented **dashboards** with tenant-specific widgets and Recharts production reports with time-zone-aware date ranges.',
              'Implemented **access control**: tenants, users, roles with permissions by area and type, guarded routes and authentication flows.',
              'Set up the frontend **architecture**: Apollo Client with GraphQL fragments and cache policies, Formik and Yup forms with backend validation errors, English and German localization, and Workbox service worker caching.',
              'Built the **ticketing** module (event creation, ticket distribution, attendee management) and the React Native app for real-time ticket validation on iOS and Android.',
              'Designed and launched a survey client application with an admin dashboard for managing responses.',
            ],
          },
          {
            name: 'Motorsport management software',
            description: 'Timing and flagging software for circuit racing events.',
            tech: ['Dart', 'Flutter', 'provider', 'sqflite', 'geolocator'],
            highlights: [
              'Developed the Flutter mobile app for race timing and flagging, with local SQLite storage, geolocation and offline connectivity handling.',
            ],
          },
          {
            name: 'Healthcare Platform',
            description:
              "Medicare nutrition and patient care platform that manages patients' treatment by generating individual weekly diet plans.",
            tech: [
              'React',
              'React Native',
              'Redux',
              'Redux Saga',
              'Redux Form',
              'React Navigation',
              'Recharts',
              'React DnD',
              'React Spring',
              'Storybook',
              'WebSockets (STOMP)',
              'OAuth',
              'REST API',
              'Jest',
            ],
            highlights: [
              '**Led the frontend for the platform:** a team of 6 developers across 5 applications (mobile app, provider portal, nutrition management, admin and games).',
              'Owned **architecture and code standards**, reviewed pull requests, managed releases to staging and production, and was the top code contributor.',
              'Established the **shared architecture and tooling** for all web apps: Redux Saga, role-based routing, a Storybook component library.',
              'Developed the **React Native patient app** for iOS and Android: daily meal plans with a calendar, swipe-to-replace items, recipe details with video, and a weekly shopping list generated from the plan.',
              'Implemented **health tracking**: an onboarding wizard for allergies, medications and habits, measurements (weight, blood pressure, glucose) with progress charts, daily quizzes and a **UPC barcode scanner** for food logging.',
              'Implemented patient-clinician **messaging** with threaded replies, video and audio recording, and document attachments.',
              'Built casino-style **mini-games** (slot machine and blackjack) with React Spring animations, embedded into the mobile app with bet and balance synchronization.',
              'Led the **provider portal** with role-based workspaces for doctors, mid-level providers and medical assistants: patient dashboards, patient charts, plan goals and nutrient targets, content libraries, and real-time messaging over WebSockets.',
              'Developed the **nutrition management** app for dietitians: recipe catalogs, meal templates with drag-and-drop ordering, nutrient settings with DRI values, diet plan algorithm rules, and DrChrono EHR integration settings.',
              'Built the **multi-tenant admin application**: tenants, clinics and providers, user management for clinical and billing roles, patient records, role-based permissions and report downloads.',
            ],
          },
          {
            name: 'Restaurant Delivery & Pickup Platform',
            description: 'Online ordering system for restaurants and hotels.',
            tech: [
              'React',
              'Redux',
              'Redux Saga',
              'WebSockets',
              'Service Workers',
              'OAuth',
              'SCSS',
            ],
            highlights: [
              'Built a **real-time order dashboard** for restaurants: order status workflow, WebSocket updates, push notifications, bill printing, QR codes and scan statistics.',
            ],
          },
        ],
      },
      {
        title: 'Software Engineer',
        start: { label: 'April 2018', iso: '2018-04' },
        end: { label: 'December 2019', iso: '2019-12' },
        summary:
          'Multilingual (Arabic/English, RTL) media portals for TV channels, with advertising and social media integrations.',
        highlights: [],
        projects: [
          {
            name: 'Sofra',
            description:
              'Culinary portal with recipes, TV shows, live streaming and a member community.',
            tech: [
              'React',
              'Redux',
              'Redux Saga',
              'Reselect',
              'Redux Form',
              'Immutable.js',
              'React Router',
              'Bootstrap',
              'Reactstrap',
              'SCSS',
              'PostCSS RTL',
              'React Localize Redux',
              'Google Publisher Tag',
              'Google Analytics',
              'React Helmet',
              'React Player',
              'YouTube API',
            ],
            highlights: [
              'Initialized and led **frontend development from scratch**, owning the architecture.',
              "Built **recipe discovery**: today's, quick and searchable recipes with categories, chefs and hosts, shows, live now and TV schedule.",
              'Built **community and user features**: contests, member recipes and user profiles with cookbook, recipe collections, shopping lists, watch later, favorite articles, taste feed, newsletters and notifications.',
              'Integrated **ads, analytics and SEO**: Google Publisher Tag ad slots, ad-block detection, Google Analytics, SEO metadata with React Helmet, social sharing and video playback with React Player and YouTube API.',
              'Contributed to **CMS admin panels** for content editors with validation and publishing statuses.',
            ],
          },
          {
            name: 'TV Drama',
            description:
              'Entertainment portal for a TV drama channel with series, live streaming and interactive content.',
            tech: [
              'React',
              'Redux',
              'Redux Saga',
              'Reselect',
              'Redux Form',
              'Immutable.js',
              'React Router',
              'Bootstrap',
              'Reactstrap',
              'SCSS',
              'PostCSS RTL',
              'React Localize Redux',
              'Google Publisher Tag',
              'Google Analytics',
              'React Helmet',
              'React Player',
              'YouTube API',
            ],
            highlights: [
              'Initialized and led **frontend development from scratch**, owning the architecture.',
              'Developed **series and programs**: episodes and archives, stars and presenters, news, reportage and exclusive content, with live streaming and playlists.',
              'Added **interactive features**: polls and quizzes, a time-zone-aware schedule, search with autosuggest, ratings, likes and user profiles.',
              'Integrated **ads, analytics and SEO**: Google Publisher Tag ads, Google Analytics, SEO metadata, social sharing and video playback.',
              'Contributed to **CMS admin panels** for content editors.',
            ],
          },
          {
            name: 'Extra News',
            description:
              'News portal for a TV news channel with breaking news, live streaming and widgets.',
            tech: [
              'React',
              'Redux',
              'Redux Saga',
              'Reselect',
              'Redux Form',
              'Immutable.js',
              'React Router',
              'Bootstrap',
              'Reactstrap',
              'SCSS',
              'PostCSS RTL',
              'React Localize Redux',
              'Google Publisher Tag',
              'Google Analytics',
              'React Helmet',
              'React Player',
              'YouTube API',
            ],
            highlights: [
              'Initialized and led **frontend development from scratch**, owning the architecture.',
              'Built **news delivery**: breaking and featured news, categories, trending topics, presenters and authors, live streaming, TV schedule, notifications and saved articles.',
              'Added **search and widgets**: search with date ranges, prayer times, sports league and live clock widgets.',
              'Integrated **ads, analytics and SEO**: Google Publisher Tag ads, Google Analytics, SEO metadata, social sharing and video playback.',
              'Contributed to **CMS admin panels** for content editors.',
            ],
          },
        ],
      },
    ],
  },
  {
    company: 'A-level Ukraine',
    logo: 'alevel',
    location: 'Kharkiv, Ukraine, On-site',
    description:
      'A-level Ukraine is an IT training company in Kharkiv offering programming courses and outsourcing and outstaffing services, placing its graduates on client projects.',
    positions: [
      {
        title: 'Junior Software Engineer',
        start: { label: 'September 2016', iso: '2016-09' },
        end: { label: 'February 2018', iso: '2018-02' },
        highlights: [
          'Converted Photoshop mockups into **page layouts** for **WordPress** websites with HTML5, CSS3, JavaScript and jQuery.',
          'Mentored children in the city’s **“Programming for Children”** course (#Itforyou, Jun 2017 - Sep 2017).',
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'WordPress', 'Photoshop'],
      },
    ],
  },
];

export const currentEmployer = experience[0];
export const currentPosition = currentEmployer.positions[0];
const earliest = <Item>(newestFirst: readonly Item[]) => newestFirst[newestFirst.length - 1];
export const careerStart = earliest(earliest(experience).positions).start;

export function employerPeriod({ positions }: Employer) {
  const start = positions.reduce((a, p) => (p.start.iso < a.iso ? p.start : a), positions[0].start);
  const end = positions.reduce<DateLabel>(
    (a, p) => (!a.iso ? a : !p.end.iso || p.end.iso > a.iso ? p.end : a),
    positions[0].end,
  );
  return { start, end };
}

export interface Education {
  school: string;
  location: string;
  degree: string;
  diploma: DocumentKey;
  start: Required<DateLabel>;
  end: Required<DateLabel>;
  details: string[];
}

export const education: Education[] = [
  {
    school: 'National Technical University “Kharkiv Polytechnic Institute”',
    location: 'Kharkiv, Ukraine',
    degree: 'Master’s degree in Computer Science',
    diploma: 'masterComputerScience',
    start: { label: 'September 2020', iso: '2020-09' },
    end: { label: 'December 2021', iso: '2021-12' },
    details: [
      'Program Subject Area: Computer Sciences.',
      'Educational Program: Computer Science. Modeling, Designing and Computer Graphics.',
      'Main fields of study: ISCE-061 Information and Communication Technologies, ISCE-0611 Computer use, ISCE-0613 Software and applications development and analysis.',
    ],
  },
  {
    school: 'National University “Yuri Kondratyuk Poltava Polytechnic”',
    location: 'Poltava, Ukraine',
    degree: 'Master’s degree in Oil and Gas Engineering',
    diploma: 'masterOilGas',
    start: { label: 'September 2019', iso: '2019-09' },
    end: { label: 'December 2020', iso: '2020-12' },
    details: [
      'Program Subject Area: Oil and Gas Engineering and Technology.',
      'Educational Program: Oil and Gas Engineering and Technology.',
    ],
  },
  {
    school: 'National University “Yuri Kondratyuk Poltava Polytechnic”',
    location: 'Poltava, Ukraine',
    degree: 'Bachelor’s degree in Mining (Drilling Wells)',
    diploma: 'bachelorMining',
    start: { label: 'September 2016', iso: '2016-09' },
    end: { label: 'June 2019', iso: '2019-06' },
    details: ['Program Subject Area: Mining.', 'Educational Program: Drilling wells.'],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  year?: number;
  url?: string;
  image?: DocumentKey;
  pdf?: string;
  inCv?: true;
}

export const certifications: Certification[] = [
  {
    title: 'Build an MCP Server',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/b17d153b3d46e04015b32b871d673ef7',
    image: 'claudeBuildAnMcpServer',
    pdf: '/certificates/build-an-mcp-server.pdf',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/e8c512aa22a485cd23f5f64f8a918f06',
    image: 'claudeCodeInAction',
    pdf: '/certificates/claude-code-in-action.pdf',
  },
  {
    title: 'Claude Platform 101',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/bb20b2dcd8bb9ffae6f5bd9fd4c2d83e',
    image: 'claudePlatform101',
    pdf: '/certificates/claude-platform-101.pdf',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/2d116404c677449f35e76307b26afbb1',
    image: 'claudeCode101',
    pdf: '/certificates/claude-code-101.pdf',
  },
  {
    title: 'Introduction to Claude Cowork',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/7f4b3ddd1c4abf97f537223fb0fa1288',
    image: 'claudeCowork',
    pdf: '/certificates/introduction-to-claude-cowork.pdf',
  },
  {
    title: 'Introduction to Claude Tag',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/30958885cc89213a5aac6ebb48f01734',
    image: 'claudeTag',
    pdf: '/certificates/introduction-to-claude-tag.pdf',
  },
  {
    title: 'Claude 101',
    issuer: 'Claude Academy',
    year: 2026,
    url: 'https://academy.claude.com/verify/d7c34d58cc963fa6e3db397e3f2d66e0',
    image: 'claude101',
    pdf: '/certificates/claude-101.pdf',
  },
  {
    title: 'EF SET English Certificate 57/100 (B2 Upper Intermediate)',
    issuer: 'EF SET',
    year: 2026,
    url: 'https://cert.efset.org/cbSU9g',
    image: 'efset2026',
    inCv: true,
  },
  {
    title: 'React.JS Developer',
    issuer: 'One Roadmap',
    year: 2026,
    url: 'https://www.oneroadmap.io/skills/react/certificate/CERT-2CCB3DC8',
    image: 'reactOneRoadmap',
  },
  {
    title: 'JavaScript',
    issuer: 'One Roadmap',
    year: 2026,
    url: 'https://www.oneroadmap.io/skills/js/certificate/CERT-2179C946',
    image: 'javascriptOneRoadmap',
  },
  {
    title: 'EF SET English Certificate 57/100 (B2 Upper Intermediate)',
    issuer: 'EF SET',
    year: 2024,
    image: 'efset2024',
  },
  {
    title: 'HTML, CSS',
    issuer: 'Test Provider',
    year: 2017,
    url: 'https://testprovider.com/ru/Certificate/Search/TP50742782',
    image: 'htmlCss',
  },
  {
    title: 'JavaScript',
    issuer: 'Test Provider',
    year: 2017,
    url: 'https://testprovider.com/ru/Certificate/Search/TP87878809',
    image: 'javascript',
  },
  {
    title: 'PHP',
    issuer: 'Test Provider',
    url: 'https://testprovider.com/ru/Certificate/Search/TP29131587',
    image: 'php',
  },
  { title: 'Front-End', issuer: 'A-level Ukraine', year: 2016 },
  { title: 'Development Basics', issuer: 'A-level Ukraine', year: 2016 },
];

export interface Volunteering {
  organization: string;
  role: string;
  start: { label: string; iso: string };
  end: { label: string; iso: string };
  note: string;
}

export const volunteering: Volunteering[] = [
  {
    organization: 'A-level Ukraine',
    role: 'Mentoring “Programming for Children”',
    start: { label: 'June 2017', iso: '2017-06' },
    end: { label: 'September 2017', iso: '2017-09' },
    note: 'Project from the City Administration: #Itforyou.',
  },
];

export interface OpenSourceProject {
  name: string;
  role: string;
  url: string;
  description: string;
  maintained: { from: number; to: number };
  inCv: boolean;
}

export const openSource: OpenSourceProject[] = [
  {
    name: 'redux-saga-controller',
    role: 'Author',
    url: 'https://redux-saga-controller.js.org/',
    description:
      'TypeScript library that simplifies React, Redux and Redux Saga integration; published on npm (18 GitHub stars) with Rollup build, Jest tests, GitHub Actions CI, automated npm publishing and documentation on js.org; used in production on the Healthcare Platform.',
    maintained: { from: 2020, to: 2026 },
    inCv: true,
  },
  {
    name: 'React TypeScript Boilerplate',
    role: 'Author',
    url: 'https://github.com/TECH-Rubicone/react-boilerplate-typescript',
    description:
      'Starter for new company projects with route service, authentication, Redux Saga, Material UI form components, localization and GitHub Actions CI.',
    maintained: { from: 2021, to: 2022 },
    inCv: false,
  },
  {
    name: 'Gulpimize',
    role: 'Author',
    url: 'https://github.com/ichabanivan/gulpimize',
    description: 'Gulp-based frontend build starter kit.',
    maintained: { from: 2017, to: 2021 },
    inCv: false,
  },
];

export interface Language {
  name: string;
  level: string;
  certificate?: { label: string; url: string };
}

export const languages: Language[] = [
  {
    name: 'English',
    level: 'B2, Upper Intermediate',
    certificate: { label: 'EF SET certificate, Nov 2026', url: 'https://cert.efset.org/cbSU9g' },
  },
  { name: 'Polish', level: 'B2, Upper Intermediate' },
  { name: 'Ukrainian', level: 'Native' },
  { name: 'Russian', level: 'C2, Fluent' },
];
