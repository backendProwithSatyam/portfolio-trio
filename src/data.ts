/**
 * Everything the site says lives here. Facts come from each person's résumé
 * (Satyam's from ../reel-portfolio/src/data.ts). Change a detail once and every
 * section, the search, the assistant and the profile panels pick it up.
 */
export type MemberId = 'satyam' | 'ritik' | 'ritesh'

/** The team's working name. Shown in the nav, the footer and the crowd watermark. */
export const team = {
  name: 'Trio',
  tag: 'BACKEND × MOBILE × MARKETING',
  lead: 'A product needs a backend that holds up, an app people keep on their phone, and someone who brings them to it. We’re one of each.',
}

export type Member = {
  id: MemberId
  name: string
  first: string
  /** The big word this person owns in the hero. */
  verb: string
  role: string
  line: string
  bio: string[]
  /** The only colour on the page: shown when this person is in focus. */
  tone: string
  /** Evens out exposure between the three photos in black and white. */
  lift: number
  email: string
  /** Optional: shown publicly only when set. */
  phone?: string
  linkedin?: string
  resume?: string
  skills: { title: string; items: string[] }[]
  extra?: { title: string; items: string[] }[]
}

export const members: Member[] = [
  {
    id: 'satyam',
    name: 'Satyam Shukla',
    first: 'Satyam',
    verb: 'Build',
    role: 'Laravel & Full-Stack Developer',
    line: 'Laravel APIs, CRM systems and the Linux servers they run on.',
    bio: [
      'I’m a backend-first full-stack developer. I care about the parts users never see: clean data models, predictable APIs, permissions that hold up.',
      'For about 3.8 years at Digicrome I’ve built and maintained Laravel applications that teams depend on daily. I also deploy what I build, so servers, Nginx, domains and SSL are part of the job.',
    ],
    tone: '#ff7a1a',
    lift: 1.06,
    email: 'shuklasatyam23056@gmail.com',
    phone: '+91-6393805011',
    linkedin: 'https://www.linkedin.com/in/satyam-shukla-46925021b',
    resume: '/Satyam-Shukla-Resume.pdf',
    skills: [
      { title: 'Backend', items: ['PHP', 'Laravel', 'REST APIs', 'MySQL', 'Eloquent ORM', 'Auth & role-based access', 'Queues & scheduled jobs', 'Webhooks & integrations', 'Query optimisation'] },
      { title: 'Cloud', items: ['Linux & Ubuntu', 'Nginx', 'Apache', 'AWS (EC2, S3, IAM)', 'DNS & SSL', 'Deployment', 'Production troubleshooting'] },
      { title: 'Frontend', items: ['JavaScript', 'Blade', 'Bootstrap 5', 'jQuery & AJAX', 'React', 'Next.js (growing)'] },
    ],
  },
  {
    id: 'ritik',
    name: 'Ritik Kumar Pandey',
    first: 'Ritik',
    verb: 'Ship',
    role: 'Mobile App Developer',
    line: 'Flutter apps on both stores, and the product plan behind them.',
    bio: [
      'I’m a Flutter engineer with 5+ live apps on the Play Store and App Store, across e-commerce, ride-sharing, travel and retail device security. I build with BLoC and Clean Architecture.',
      'At Shurt Tech I lead project delivery and own the product roadmap for SHURT HRMS. I join client meetings and demos from the first conversation through to the proposal.',
    ],
    tone: '#4c9dff',
    lift: 1.2,
    email: 'rkrpt1357@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ritikpandey05',
    skills: [
      { title: 'Mobile', items: ['Flutter', 'Dart', 'BLoC', 'Clean Architecture', 'GetX', 'Android SDK', 'Gradle', 'Java (working)'] },
      { title: 'Integrations', items: ['Firebase', 'Socket.IO', 'Google Maps', 'Razorpay', 'PhonePe', 'Push notifications', 'Third-party APIs'] },
      { title: 'Product', items: ['Roadmaps', 'Requirement gathering', 'Sprint planning', 'Client demos', 'UAT', 'Release management'] },
    ],
  },
  {
    id: 'ritesh',
    name: 'Ritesh Pandey',
    first: 'Ritesh',
    verb: 'Grow',
    role: 'Performance Marketing Specialist',
    line: 'Meta and Google campaigns that bring in leads worth calling.',
    bio: [
      'I’m a performance marketer. I plan and run Facebook, Instagram and Google campaigns, and use the data to decide what to scale and what to stop.',
      'I started in SEO in 2021 and moved into paid ads in March 2023. I’ve run campaigns ever since, at three companies.',
      'At Aurum Analytica I generate real-estate leads: targeting by location, income and buyer intent, filtering out casual enquiries, and working with sales to see which leads turned into site visits.',
    ],
    tone: '#2fc47c',
    lift: 1,
    email: 'riteshpandey8847@gmail.com',
    skills: [
      { title: 'Paid ads', items: ['Meta Ads', 'Facebook Ads', 'Instagram Ads', 'Google Ads', 'Campaign planning', 'Daily optimisation', 'Scaling campaigns'] },
      { title: 'Targeting & leads', items: ['Location targeting', 'Income segments', 'Business profiles', 'Buyer intent', 'Conditional lead forms', 'Lead qualification', 'Audience testing', 'Creative testing'] },
      { title: 'Measurement', items: ['Cost per lead (CPL)', 'DRR', 'Lead quality ratio', 'Google Analytics', 'Excel dashboards', 'Client reporting'] },
      { title: 'SEO & channels', items: ['SEO', 'Keyword research', 'Search Console', 'Google Business Profiles', 'WordPress', 'Organic social', 'WhatsApp marketing', 'Email marketing', 'Canva'] },
    ],
    extra: [
      { title: 'Education', items: ['BSc, BBMKU Dhanbad (2016–2019)', 'Intermediate of Science, Jharkhand Board (2014–2016)'] },
      { title: 'Languages', items: ['Hindi', 'English'] },
    ],
  },
]

export const byId = Object.fromEntries(members.map((m) => [m.id, m])) as Record<MemberId, Member>

export const stats: { value: string; unit?: string; label: string; who: MemberId }[] = [
  { value: '3.8', unit: 'yrs', label: 'building Laravel products that teams use every day', who: 'satyam' },
  { value: '5+', label: 'apps live on the Play Store and App Store', who: 'ritik' },
  { value: '25%', label: 'more transactions after a checkout redesign', who: 'ritik' },
  { value: '3.7', unit: 'yrs', label: 'running paid ad campaigns back to back, at three companies', who: 'ritesh' },
]

/* ------------------------------------------------------------------ brief */

export type Need = { id: string; label: string; who: Partial<Record<MemberId, string>> }

export const needs: Need[] = [
  {
    id: 'product',
    label: 'A whole product',
    who: {
      satyam: 'Database, APIs, admin panel and the servers.',
      ritik: 'The app for Android and iOS, plus the delivery plan.',
      ritesh: 'Launch campaigns on Meta and Google, with lead forms and daily tracking.',
    },
  },
  {
    id: 'app',
    label: 'A mobile app',
    who: {
      ritik: 'Flutter app with payments, maps and store releases.',
      satyam: 'The Laravel API and hosting behind it.',
    },
  },
  {
    id: 'crm',
    label: 'A CRM or HR system',
    who: {
      satyam: 'Leads, roles, approvals, reports and dashboards.',
      ritik: 'Product scope, user testing and the mobile side.',
    },
  },
  {
    id: 'leads',
    label: 'More leads',
    who: {
      ritesh: 'Meta and Google campaigns, forms that filter casual enquiries, and cost per lead checked daily.',
      satyam: 'Landing pages wired straight into your CRM.',
    },
  },
  {
    id: 'site',
    label: 'A website people find',
    who: {
      satyam: 'A fast, responsive Laravel site with clean markup.',
      ritesh: 'Keyword research, SEO and Search Console.',
    },
  },
  {
    id: 'fix',
    label: 'Something live, fixed',
    who: {
      satyam: 'Servers, SSL, slow queries and production bugs.',
      ritik: 'App crashes, performance and releases.',
    },
  },
]

/* ------------------------------------------------------------------ ads */

/** The section about paid campaigns. `months` sets how wide each job is on the timeline. */
export const ads = {
  who: 'ritesh' as MemberId,
  lead: 'Ritesh has run paid campaigns back to back since March 2023. Today that means Meta and Google ads for real estate, judged on cost per lead and lead quality.',
  steps: [
    { id: 'target', label: 'Find the right buyers', body: 'Audiences are built from where people live, what they earn, what they do and how close they are to buying.' },
    { id: 'test', label: 'Test, then scale', body: 'New audiences, creatives and locations run side by side. The ones that bring good leads get scaled.' },
    { id: 'filter', label: 'Filter casual clicks', body: 'Conditional lead forms ask the next question based on the last answer, so sales hears from serious buyers and investors.' },
    { id: 'measure', label: 'Check the cost daily', body: 'Cost per lead is read together with lead quality. A low cost means little if those leads never buy.' },
    { id: 'learn', label: 'Ask sales what happened', body: 'Site visits and conversion feedback go back into the targeting, so the next round starts smarter.' },
  ],
  filters: ['Location', 'Income segment', 'Business profile', 'Buyer intent'],
  timeline: [
    { company: 'Online Strikers', what: 'SEO and websites', dates: 'Dec 2021 – Mar 2023', months: 15, paid: false },
    { company: 'Payexel Solutions', what: 'Facebook and Instagram ads', dates: 'Mar – Aug 2023', months: 6, paid: true },
    { company: 'The DGB Networks', what: 'Facebook and Instagram ads', dates: 'Sep 2023 – Sep 2024', months: 12, paid: true },
    { company: 'Aurum Analytica', what: 'Meta and Google ads for real estate', dates: 'Sep 2024 – present', months: 27, paid: true },
  ],
}

/* ------------------------------------------------------------------ work */

export type Project = {
  id: string
  who: MemberId
  title: string
  category: string
  summary: string
  features: string[]
  stack: string[]
  status: string
  /** Add real links here (store page, live site) and a button appears. */
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'hrms',
    who: 'ritik',
    title: 'SHURT HRMS',
    category: 'HR platform · Web, Android, iOS',
    summary: 'An AI-powered HR platform for Indian businesses covering attendance, payroll, leave, shifts and employee records.',
    features: ['Face-recognition attendance with anti-spoofing', 'Payroll with statutory deductions', 'Geo-tagged work timelines', 'Bilingual AI assistant (English and Hindi)', 'Tasks created from meeting notes', 'Guided setup without IT support'],
    stack: ['Web', 'Android', 'iOS', 'AI assistant'],
    status: 'Product Manager at Shurt Tech',
  },
  {
    id: 'crm',
    who: 'satyam',
    title: 'CRM & Lead Management',
    category: 'Business software · Laravel',
    summary: 'A lead pipeline for sales teams: capture leads from forms and integrations, assign them to agents, move them through stages and keep a full activity trail.',
    features: ['Lead assignment & tracking', 'Roles & permissions', 'Stages, comments & history', 'Reporting dashboards', 'Third-party integrations'],
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'jQuery / AJAX', 'Bootstrap 5'],
    status: 'In production, private company work',
  },
  {
    id: 'realestate',
    who: 'ritesh',
    title: 'Real-Estate Lead Generation',
    category: 'Campaigns · Aurum Analytica',
    summary: 'Meta and Google campaigns that bring in property buyers, with forms that filter serious enquiries from casual ones.',
    features: ['Meta and Google campaigns side by side', 'Targeting by location, income, business profile and buyer intent', 'Daily optimisation for cost per lead and DRR', 'Lead quality and site visits reviewed with sales'],
    stack: ['Meta Ads', 'Google Ads', 'Conditional lead forms', 'Excel'],
    status: 'September 2024 to present',
  },
  {
    id: 'ridepulse',
    who: 'ritik',
    title: 'RidePulse',
    category: 'Ride-sharing · Play Store, App Store',
    summary: 'A ride-sharing app, first released as BOR, with live booking and driver tracking. Later extended with home services and parcel delivery.',
    features: ['Live booking', 'Driver tracking on Google Maps', 'Ride history', 'Home services', 'Parcel delivery'],
    stack: ['Flutter', 'Dart', 'Socket.IO', 'Google Maps'],
    status: 'Released on the Play Store and App Store',
  },
  {
    id: 'leadforms',
    who: 'ritesh',
    title: 'Lead Qualification Forms',
    category: 'Lead quality · Aurum Analytica',
    summary: 'Conditional lead forms for property campaigns. Each answer decides the next question, which separates serious buyers and investors from casual enquiries.',
    features: ['Questions that change with each answer', 'Serious buyers and investors filtered early', 'Lead quality tracked with the sales team'],
    stack: ['Conditional lead forms', 'Meta Ads', 'Google Ads'],
    status: 'Part of current work at Aurum Analytica',
  },
  {
    id: 'web',
    who: 'satyam',
    title: 'Business Websites & Landing Pages',
    category: 'Marketing sites · Laravel + Blade',
    summary: 'Responsive company websites and campaign landing pages: fast pages, clean markup and lead forms wired straight into the CRM.',
    features: ['Laravel & Blade development', 'Responsive UI', 'Lead-generation forms', 'SEO & performance'],
    stack: ['Laravel', 'Blade', 'Bootstrap 5', 'JavaScript', 'MySQL'],
    status: 'In production, private company work',
  },
  {
    id: 'mobimart',
    who: 'ritik',
    title: 'My Mobimart',
    category: 'Grocery e-commerce · Play Store',
    summary: 'A grocery app that lets local vendors sell online and deliver within a defined area.',
    features: ['Local vendors', 'Delivery by area', 'Play Store release'],
    stack: ['Flutter', 'Dart'],
    status: 'Released on the Play Store',
  },
  {
    id: 'cloud',
    who: 'satyam',
    title: 'Cloud-Hosted Web Apps',
    category: 'Infrastructure · Linux',
    summary: 'Taking Laravel applications from repository to running service: Ubuntu servers, Nginx and PHP-FPM, SSL, DNS, and keeping it all healthy.',
    features: ['Linux server deployment', 'Nginx configuration', 'Domains, DNS & SSL', 'Hosting & troubleshooting'],
    stack: ['Ubuntu', 'Nginx', 'Apache', 'AWS EC2 / S3', 'Git'],
    status: 'Ongoing responsibility',
  },
  {
    id: 'testing',
    who: 'ritesh',
    title: 'Audience & Creative Testing',
    category: 'Testing · Aurum Analytica',
    summary: 'Launching and testing new audiences, creatives and locations, then scaling the campaigns that improve lead results.',
    features: ['New audiences', 'New creatives', 'New locations', 'Campaigns scaled on results'],
    stack: ['Meta Ads', 'Google Ads'],
    status: 'Part of current work at Aurum Analytica',
  },
  {
    id: 'thirdeye',
    who: 'ritik',
    title: 'Third Eye',
    category: 'Device security · Mobile retail',
    summary: 'An EMI safety app for mobile retailers, giving them control over phones sold on instalments.',
    features: ['IMEI-based remote access', 'QR provisioning', 'Kiosk mode', 'Factory-reset protection block'],
    stack: ['Flutter', 'Android SDK'],
    status: 'Built for mobile retailers',
  },
  {
    id: 'social',
    who: 'ritesh',
    title: 'Facebook & Instagram Ads',
    category: 'Campaigns · The DGB Networks',
    summary: 'A full year as the Facebook Ads Executive: planning and managing Facebook and Instagram campaigns, with every creative asset coordinated across the team.',
    features: ['Campaign planning', 'Day-to-day ad management', 'Creative assets briefed and collected'],
    stack: ['Facebook Ads', 'Instagram Ads'],
    status: 'September 2023 to September 2024',
  },
  {
    id: 'msrlm',
    who: 'ritik',
    title: 'MH-SRLM Farmer Platform',
    category: 'Public sector · Maharashtra',
    summary: 'A digital platform for a Farmer Producer Company in the goat-farming value chain, under the Maharashtra State Rural Livelihoods Mission.',
    features: ['Requirements from field-level users', 'Sprint planning and reviews', 'User acceptance testing', 'Release and post-launch support'],
    stack: ['Project delivery', 'UAT', 'Release planning'],
    status: 'Project Manager at Shurt Tech',
  },
  {
    id: 'react',
    who: 'satyam',
    title: 'React & Next.js Interfaces',
    category: 'Frontend · Growing practice',
    summary: 'Component-driven frontends that consume Laravel APIs, with reusable UI, responsive layouts and typed data fetching.',
    features: ['Modern frontend architecture', 'Responsive interfaces', 'API integration'],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    status: 'Active learning & side projects',
  },
  {
    id: 'paidorganic',
    who: 'ritesh',
    title: 'Paid + Organic Social',
    category: 'Social · Payexel Solutions',
    summary: 'Facebook and Instagram ads alongside organic social, SEO and website updates for one company.',
    features: ['Lead-generation campaigns', 'Paid and organic social', 'SEO and keyword research', 'WordPress updates', 'Canva creatives'],
    stack: ['Meta Ads', 'Google Analytics', 'Search Console', 'WordPress', 'Canva'],
    status: 'March 2023 to August 2023',
  },
  {
    id: 'trip5',
    who: 'ritik',
    title: 'Trip5 AI',
    category: 'Travel · Trip planner',
    summary: 'A trip planner that keeps the timeline, bookings and shared costs of a group trip in one place.',
    features: ['Trip timelines and itineraries', 'Hotel and flight bookings', 'Group expense splitting'],
    stack: ['Flutter', 'Dart'],
    status: 'Mobile app',
  },
  {
    id: 'flutter',
    who: 'satyam',
    title: 'Flutter + Laravel Apps',
    category: 'Mobile · Cross-platform',
    summary: 'Cross-platform apps with login, sessions and API-connected screens backed by Laravel.',
    features: ['Cross-platform UI', 'API-connected workflows', 'Auth & session handling'],
    stack: ['Flutter', 'Dart', 'Laravel API', 'REST'],
    status: 'In development, growing skill',
  },
  {
    id: 'dashboards',
    who: 'ritesh',
    title: 'Campaign Reports & Dashboards',
    category: 'Reporting · Aurum Analytica',
    summary: 'Campaign data turned into Excel reports and dashboards, used for internal tracking and client updates.',
    features: ['Cost per lead, DRR and lead quality ratio', 'Dashboards for client updates', 'Campaign documentation', 'Data accuracy checks'],
    stack: ['Excel', 'Meta Ads', 'Google Ads'],
    status: 'Part of current work at Aurum Analytica',
  },
  {
    id: 'seo',
    who: 'ritesh',
    title: 'SEO & Search Rankings',
    category: 'Organic · Online Strikers',
    summary: 'Improving organic rankings and website traffic with keyword research, site updates and regular reporting.',
    features: ['Keyword research', 'Search Console reporting', 'WordPress sites designed and managed', 'Basic technical improvements'],
    stack: ['SEO', 'Google Analytics', 'Search Console', 'WordPress'],
    status: 'December 2021 to March 2023',
  },
  {
    id: 'digimep',
    who: 'ritik',
    title: 'Digi MEP 360',
    category: 'Service app · Machine makers',
    summary: 'A service app built for companies that manufacture machines.',
    features: ['Built for machine OEMs'],
    stack: ['Flutter', 'Dart'],
    status: 'Mobile app',
  },
  {
    id: 'gbp',
    who: 'ritesh',
    title: 'Google Business Profiles',
    category: 'Local search · Online Strikers',
    summary: 'Creating and managing Google Business profiles for clients, alongside their websites and SEO.',
    features: ['Profiles created for clients', 'Ongoing profile management', 'Keyword research for search visibility'],
    stack: ['Google Business Profile', 'SEO', 'WordPress'],
    status: 'December 2021 to March 2023',
  },
]

/* ------------------------------------------------------------------ experience */

export type Job = { who: MemberId; role: string; company: string; dates: string; now?: boolean; points: string[] }

export const jobs: Job[] = [
  {
    who: 'satyam',
    role: 'Software Developer',
    company: 'Digicrome Pvt Ltd',
    dates: '~3.8 years, present',
    now: true,
    points: [
      'CRM and lead management with stages, activity history, role-based permissions and dashboards.',
      'HRMS and ERP-style modules: approval flows, scheduled jobs, queued notifications, admin panels.',
      'REST APIs for web and mobile clients, third-party integrations and webhooks.',
      'Laravel and Blade websites with lead forms, SEO basics and performance tuning.',
      'Linux servers, Nginx, Apache, DNS, SSL and AWS, plus production troubleshooting.',
    ],
  },
  {
    who: 'ritik',
    role: 'Project Manager & Product Manager, HRMS',
    company: 'Shurt Tech',
    dates: 'Present',
    now: true,
    points: [
      'Owns SHURT HRMS end to end, with a roadmap built from customer feedback in retail, manufacturing, logistics, education and real estate.',
      'Led delivery of a farmer platform under the Maharashtra State Rural Livelihoods Mission, from requirements to post-launch support.',
      'Runs agile delivery, Git workflows and release schedules for the engineering team.',
      'Still hands-on in Flutter: code reviews, architecture decisions and difficult bugs.',
    ],
  },
  {
    who: 'ritesh',
    role: 'Performance Marketer',
    company: 'Aurum Analytica',
    dates: 'Sep 2024 – present',
    now: true,
    points: [
      'Manages and optimises Meta and Google campaigns that generate real-estate leads.',
      'Plans targeting by location, income segment, business profile and buyer intent.',
      'Monitors campaigns daily to improve cost per lead, DRR and lead quality ratio.',
      'Builds conditional lead forms that filter serious buyers and investors.',
      'Tests new audiences, creatives and locations, then scales the campaigns.',
      'Works with sales on lead quality, site visits and conversion feedback.',
      'Builds Excel reports and dashboards for the team and for client updates.',
    ],
  },
  {
    who: 'ritik',
    role: 'Flutter Developer',
    company: 'BM Digital Utilization',
    dates: 'From Mar 2024',
    points: [
      'Designed, built and released 5+ apps on the Play Store and App Store.',
      'Redesigned a checkout flow, which increased transactions by 25%.',
      'Cut crash rates by 30% by improving code and app structure.',
      'Built live booking and tracking over sockets, and added Razorpay and PhonePe payments.',
      'Delivered on time more than 90% of the time.',
    ],
  },
  {
    who: 'ritesh',
    role: 'Facebook Ads Executive',
    company: 'The DGB Networks Pvt. Ltd.',
    dates: 'Sep 2023 – Sep 2024',
    points: ['A full year planning and managing Facebook and Instagram ads.', 'Coordinated with the team on every asset the campaigns needed.'],
  },
  {
    who: 'ritesh',
    role: 'Digital Marketing Executive',
    company: 'Payexel Solutions Pvt. Ltd.',
    dates: 'Mar 2023 – Aug 2023',
    points: [
      'Managed Facebook and Instagram ad campaigns to reach target audiences and generate leads.',
      'Handled social media, both paid and organic.',
      'Worked on organic rankings and traffic with SEO and keyword research.',
      'Tracked performance in Google Analytics and Search Console.',
      'Kept WordPress sites up to date and made creatives in Canva.',
    ],
  },
  {
    who: 'ritesh',
    role: 'Digital Marketing Executive',
    company: 'Online Strikers',
    dates: 'Dec 2021 – Mar 2023',
    points: [
      'Managed SEO to improve rankings and website traffic.',
      'Reported performance with Google Analytics and Search Console.',
      'Created and managed Google Business profiles for clients.',
      'Designed and managed WordPress websites.',
    ],
  },
]

/* ------------------------------------------------------------------ process */

export const relay: { step: string; body: string; who: MemberId[] }[] = [
  { step: 'Brief', body: 'One call with all three of us. What it does, who it’s for, what “done” means.', who: ['satyam', 'ritik', 'ritesh'] },
  { step: 'Plan', body: 'Scope, timeline and sprints, written down before anyone builds.', who: ['ritik'] },
  { step: 'Backend', body: 'Database, API and permissions, running on a real server early.', who: ['satyam'] },
  { step: 'App', body: 'The app on top of that API, tested on Android and iOS.', who: ['ritik'] },
  { step: 'Release', body: 'Servers, domains and store listings go live together.', who: ['satyam', 'ritik'] },
  { step: 'Campaign', body: 'Ads start with tracking in place, so each lead has a source.', who: ['ritesh'] },
  { step: 'Improve', body: 'Lead quality, crashes and slow queries decide what’s next.', who: ['satyam', 'ritik', 'ritesh'] },
]

export const tools: { name: string; who: MemberId }[] = [
  { name: 'Laravel', who: 'satyam' },
  { name: 'Flutter', who: 'ritik' },
  { name: 'Meta Ads', who: 'ritesh' },
  { name: 'MySQL', who: 'satyam' },
  { name: 'Instagram Ads', who: 'ritesh' },
  { name: 'Firebase', who: 'ritik' },
  { name: 'Google Ads', who: 'ritesh' },
  { name: 'Nginx', who: 'satyam' },
  { name: 'Socket.IO', who: 'ritik' },
  { name: 'Search Console', who: 'ritesh' },
  { name: 'AWS', who: 'satyam' },
  { name: 'Razorpay', who: 'ritik' },
  { name: 'Google Analytics', who: 'ritesh' },
  { name: 'WordPress', who: 'ritesh' },
]
