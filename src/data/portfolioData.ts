import {
  Project,
  LiveWebsite,
  Skill,
  BlogPost,
} from '../types';

export const RESUME_URL = '/assets/aistudio/Tin_Myo_Win__Eric__Resume_f29be290.pdf';

export const PROFILE = {
  fullName: 'Tin Myo Win',
  nickname: 'Eric',
  role: 'Full Stack Web Developer & Frontend Engineer',
  subtitle: 'Technical SEO Webmaster · WordPress, React, Next.js & Headless CMS',
  yearsExp: '9+',
  email: 'tinmyowintmw6@gmail.com',
  phone: '+66 94 993 1790',
  phoneHref: 'tel:+66949931790',
  whatsapp: '+95 9 772 713 564',
  whatsappHref: 'https://wa.me/959772713564',
  lineId: '11081991eric',
  githubUrl: 'https://github.com/tinmyowintmw6',
  linkedinUrl: 'https://www.linkedin.com/in/tin-myo-win-eric-7b2986184',
  summary:
    'Web Developer with over 9 years of experience designing, building, and maintaining high-performance static and dynamic websites across modern frontend frameworks, custom PHP/MySQL backends, REST APIs, Headless CMS platforms, WordPress, Drupal, and Magento 2.',
  secondarySummary:
    'Specialized in Technical SEO, Core Web Vitals (LCP, INP, CLS), structured JSON-LD schema, server administration (AWS, cPanel, DNS, SSL), analytics (GA4, GTM), and AI-assisted development workflows using Claude and OpenAI Codex.',
};

export const SKILLS_DATA: Skill[] = [
  {
    name: 'React.js / Next.js',
    level: 92,
    category: 'Frontend',
    icon: 'RE',
    description:
      'Builds responsive web applications and SEO-friendly SSR/SSG portals with modern hooks, component architecture, and fast page performance.',
  },
  {
    name: 'JavaScript (ES6+) / jQuery',
    level: 94,
    category: 'SEO & Core',
    icon: 'JS',
    description:
      'Delivers clean interactive UI logic, AJAX workflows, API integrations, and cross-browser responsive layouts from PSD/Figma designs.',
  },
  {
    name: 'Headless CMS & REST APIs',
    level: 90,
    category: 'Backend',
    icon: 'API',
    description:
      'Architects decoupled content workflows and backend REST endpoints powering platforms like Perth Bus & Coach Charter with clean data contracts.',
  },
  {
    name: 'PHP & MySQL',
    level: 92,
    category: 'Backend',
    icon: 'PHP',
    description:
      'Engineers dynamic server-side applications, custom shopping carts, relational MySQL schemas, and tailored client admin backends.',
  },
  {
    name: 'WordPress / Drupal / Magento 2',
    level: 95,
    category: 'Backend',
    icon: 'CMS',
    description:
      'Manages, customizes, and scales 100+ multi-region CMS and e-commerce sites including plugin architecture, security, caching, and migrations.',
  },
  {
    name: 'Tailwind / SCSS / Bootstrap / MUI',
    level: 95,
    category: 'Frontend',
    icon: 'CSS',
    description:
      'Crafts mobile-first responsive systems, reusable design tokens, crisp typographic hierarchy, and zero-layout-shift frontend layouts.',
  },
  {
    name: 'AWS / cPanel / WHM / DNS & SSL',
    level: 88,
    category: 'DevOps & Cloud',
    icon: 'AWS',
    description:
      'Administers production hosting environments, domain routing, DNS records, SSL hardening, Git/GitLab workflows, and high-uptime migrations.',
  },
  {
    name: 'Technical SEO & Core Web Vitals',
    level: 96,
    category: 'SEO & Core',
    icon: 'SEO',
    description:
      'Optimizes LCP, INP, CLS, JSON-LD schema markup, crawl budgets, XML sitemaps, GA4, GTM, Search Console, Screaming Frog, Ahrefs, and SEMrush.',
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'perth-bus-coach-charter',
    title: 'Perth Bus & Coach Charter',
    description:
      'Full-stack charter platform featuring a decoupled Headless CMS, custom REST API backend, structured fleet pages, and quote lead capture.',
    longDescription:
      'Perth Bus & Coach Charter is engineered as a modern full-stack web platform combining a custom backend, REST API endpoints, and a Headless CMS content layer with a fast, SEO-optimized frontend. Editors manage routes, vehicle capacities, pricing content, and landing pages centrally while the API serves clean structured payloads with high Core Web Vitals and JSON-LD schema.',
    category: 'Full Stack',
    tags: ['Headless CMS', 'REST API', 'Backend', 'Frontend', 'Technical SEO'],
    liveUrl: 'https://perthbusandcoachcharter.com.au/',
    company: 'The Coach Company UK',
    region: 'Western Australia',
    role: 'Full Stack Web Developer & Webmaster',
    year: '2025',
    previewVariant: 'headless-cms',
    features: [
      'Decoupled Headless CMS managing fleet, routes, and landing content',
      'Custom backend and REST API endpoints for dynamic data & quote flows',
      'Structured JSON-LD schema markup for local search visibility',
      'Core Web Vitals tuned for fast LCP, low CLS, and mobile conversion',
    ],
  },
  {
    id: 'mybus4u-booking',
    title: 'MyBus4U Booking Platform',
    description:
      'End-to-end coach booking and reservation portal connecting passengers to real-time routes, pricing, and operator scheduling.',
    longDescription:
      'Developed and maintained across the MyBus4U web ecosystem (mybus4u.com and booking.mybus4u.com), enabling streamlined ticket discovery, route selection, and online charter inquiries. Focused on server reliability, SSL/DNS routing, conversion UX, and analytics tracking across the booking funnel.',
    category: 'Full Stack',
    tags: ['Booking Portal', 'API Integration', 'GA4 / GTM', 'Performance'],
    liveUrl: 'https://booking.mybus4u.com/',
    company: 'The Coach Company UK',
    region: 'United Kingdom',
    role: 'Webmaster & Full Stack Developer',
    year: '2024 – Present',
    previewVariant: 'booking',
    features: [
      'Dedicated booking subdomain routing with SSL and DNS hardening',
      'Conversion-focused checkout and inquiry CTA hierarchy',
      'End-to-end GA4 & Google Tag Manager funnel tracking',
      'Cross-device responsive layout tuned for mobile travelers',
    ],
  },
  {
    id: 'coach-company-flagship',
    title: 'The Coach Company Global Ecosystem',
    description:
      'Multi-region flagship transport network spanning the UK, Australia, and New Zealand with shared brand architecture and SEO governance.',
    longDescription:
      'Oversee the core brand properties including thecoachcompany.com, thecoachcompany.co.uk, thecoachcompany.co.nz, coachhire.com.au, and aclasscoachhire.co.uk. Covers AWS/cPanel infrastructure, technical SEO crawls, SSR/SSG architectural guidance, and high-availability maintenance.',
    category: 'Systems',
    tags: ['AWS', 'cPanel', 'DNS / SSL', 'Multi-Site Architecture'],
    liveUrl: 'https://thecoachcompany.com/',
    company: 'The Coach Company UK',
    region: 'UK · AU · NZ',
    role: 'Webmaster & Systems Admin',
    year: '2024 – Present',
    previewVariant: 'network',
    relatedCount: 115,
    features: [
      'Multi-domain DNS, SSL, and hosting governance across 100+ sites',
      'Enterprise subdomain integrations (EDF, University of Birmingham, Alton Towers)',
      'Centralized XML sitemaps, canonical rules, and crawl-budget hygiene',
      'Server log monitoring, uptime troubleshooting, and caching policies',
    ],
  },
  {
    id: 'uk-regional-network',
    title: 'UK Regional & Borough Coach Network',
    description:
      '29 localized UK borough and regional coach hire sites engineered for hyper-local search indexing and fast lead conversion.',
    longDescription:
      'Built, scaled, and maintain localized sites across London boroughs (Barnet, Croydon, Ealing, Newham, Brent, Bromley, Wandsworth, Lambeth, Southwark), major UK cities (London, Birmingham, Manchester, Oxford, Coventry, Sheffield, Newcastle, Norwich, Nottingham, Glasgow, Edinburgh, Reading), and Home Counties commuter hubs (Harrow, St Albans, Slough, Luton, Watford, and more).',
    category: 'Frontend',
    tags: ['Technical SEO', 'Schema Markup', 'WordPress', 'CRO'],
    liveUrl: 'https://thelondoncoachcompany.co.uk/',
    company: 'The Coach Company UK',
    region: 'United Kingdom',
    role: 'Webmaster & Frontend Developer',
    year: '2024 – Present',
    previewVariant: 'network',
    relatedCount: 32,
    features: [
      'Hyper-local landing pages with clean H1–H3 hierarchy and internal linking',
      'Rich JSON-LD LocalBusiness and Service schema markup',
      'Unified brand components adapted for 30+ regional markets',
      'PageSpeed & GTmetrix compression, caching, and script deferral',
    ],
  },
  {
    id: 'au-national-regional',
    title: 'Australia National & Regional Coach Network',
    description:
      '47+ capital city and regional Australian coach websites across NSW, VIC, QLD, WA, SA, and TAS optimized for organic discovery.',
    longDescription:
      'Expanded the group footprint across Australia—from Canberra, Melbourne, Perth, Sydney, Adelaide, Brisbane, Hobart, and Darwin into regional hubs such as Gold Coast, Sunshine Coast, Geelong, Ballarat, Cairns, Townsville, Newcastle, Wollongong, and Bunbury—plus 15 local suburb bus hire domains.',
    category: 'Frontend',
    tags: ['Multi-Region', 'On-Page SEO', 'Responsive UI', 'Core Web Vitals'],
    liveUrl: 'https://themelbournecoachcompany.com.au/',
    company: 'The Coach Company UK',
    region: 'Australia',
    role: 'Webmaster & Frontend Developer',
    year: '2024 – Present',
    previewVariant: 'network',
    relatedCount: 65,
    features: [
      'Complete national footprint covering all major AU states & territories',
      'Consistent mobile-first UX tuned for local bus & charter quotes',
      'Structured XML sitemap and robots.txt crawl governance',
      'Search Console monitoring across 60+ regional domains',
    ],
  },
  {
    id: 'voova-corporate-suite',
    title: 'RideVoova & Voova Group',
    description:
      'Modern mobility brand portals powering RideVoova, Voova Group, A Class Coach Hire, and enterprise partner subdomains.',
    longDescription:
      'Delivered polished brand storytelling and conversion-oriented web experiences for ridevoova.com, voovagroup.com, aclasscoachhire.co.uk, aclasscorporatetravel.co.uk, and dedicated partner portals including edf.thecoachcompany.co.uk, uob.thecoachcompany.co.uk, and altontowers.thecoachcompany.com.',
    category: 'Frontend',
    tags: ['Brand UI', 'Corporate Travel', 'Responsive Design', 'GTM'],
    liveUrl: 'https://ridevoova.com/',
    company: 'The Coach Company UK',
    region: 'United Kingdom',
    role: 'Frontend Developer & Webmaster',
    year: '2024 – Present',
    previewVariant: 'corporate',
    features: [
      'Refined corporate positioning and responsive visual hierarchy',
      'Dedicated enterprise partner portals (EDF, UoB, Alton Towers)',
      'Fast asset delivery with image optimization and lazy loading',
      'Integrated campaign tracking with GA4 and GTM',
    ],
  },
  {
    id: 'coach-hire-directory',
    title: 'Coach Hire Directory & Editorial Hub',
    description:
      'Backend-supported directory platform and content ecosystem linking UK operators, booking leads, and SEO travel publications.',
    longDescription:
      'Maintained the coachhiredirectory.com platform, blog.coachhire.directory, and affiliated travel editorial sites including the-travel-blog.com, news.donttravelempty.com, amazingdaysout.au, and city-specific days-out guides designed for topical authority and organic traffic capture.',
    category: 'Backend',
    tags: ['Directory CMS', 'PHP / MySQL', 'Editorial SEO', 'API'],
    liveUrl: 'https://coachhiredirectory.com/',
    company: 'The Coach Company UK',
    region: 'Global',
    role: 'Webmaster & Backend Maintainer',
    year: '2024 – Present',
    previewVariant: 'directory',
    features: [
      'Structured operator listing taxonomy and category indexing',
      'Editorial content hubs supporting internal linking authority',
      'Technical crawl audits eliminating broken links and redirect chains',
      'Cross-domain analytics and organic search reporting',
    ],
  },
  {
    id: 'getabus-australia',
    title: 'GetABus & Low Cost Self-Drive',
    description:
      'Vehicle charter and self-drive rental platforms tailored for Australian travelers seeking quick online quote generation.',
    longDescription:
      'Supported architecture, speed tuning, hosting reliability, and SEO compliance for getabus.com.au, lowcostselfdrive.com.au, and sydneyconnection.com.au with clear call-to-action flows and mobile responsiveness.',
    category: 'Systems',
    tags: ['Hosting & DNS', 'Performance', 'SSL', 'Lead Gen'],
    liveUrl: 'https://getabus.com.au/',
    company: 'The Coach Company UK',
    region: 'Australia',
    role: 'Webmaster & Systems Engineer',
    year: '2024 – Present',
    previewVariant: 'booking',
    features: [
      'Reliable DNS, SSL, and cPanel/AWS deployment configuration',
      'Streamlined quote funnel optimized for Quality Scores',
      'Core Web Vitals tuning across mobile and desktop viewports',
      'Proactive plugin security, caching, and uptime maintenance',
    ],
  },
  {
    id: 'jt-group-job-board',
    title: 'JT Group Job Board & Custom CMS',
    description:
      'Custom recruitment portal and agency backend featuring job listings, candidate workflows, and bespoke CMS administration.',
    longDescription:
      'Developed during tenure at TINL Singapore. Built scalable frontend templates and backend-connected content management features so internal recruiters and clients can update job listings and handle submissions cleanly with full training documentation.',
    category: 'Full Stack',
    tags: ['PHP', 'MySQL', 'Custom CMS', 'WordPress'],
    liveUrl: 'https://jt-group.sg/',
    company: 'TINL',
    region: 'Singapore',
    role: 'WordPress & Full Stack Developer',
    year: '2023',
    previewVariant: 'job-board',
    features: [
      'Custom CMS workflows enabling non-technical staff updates',
      'Structured job board architecture with fast filtering',
      'Server setup with cPanel, AWS, DNS, and SSL security',
      'Comprehensive user guide documentation and client handover',
    ],
  },
  {
    id: 'ageless-medical-tinl',
    title: 'Ageless Medical & Aesthetics Suite',
    description:
      'High-trust Singapore healthcare and aesthetics websites integrated with custom shopping cart transactions and CMS control.',
    longDescription:
      'Engineered and maintained Ageless Medical, Ageless Medi Aesthetics, OTOT Consulting, BC Air, Eco Care, Cool Air Solution, and Strategic Wealth (SWO) for TINL Singapore, pairing clean UI precision with a custom client CMS and analytics instrumentation.',
    category: 'Backend',
    tags: ['Custom Cart', 'PHP / MySQL', 'CMS Backend', 'GA / GTM'],
    liveUrl: 'https://www.iamageless.com.sg/ageless-medical',
    company: 'TINL',
    region: 'Singapore',
    role: 'WordPress & Backend Developer',
    year: '2023',
    previewVariant: 'medical',
    features: [
      'Custom shopping cart transaction pipeline linked to bespoke CMS',
      'Clean medical-grade frontend architecture and mobile layouts',
      'On-page SEO, Google Analytics, and GTM event tracking',
      'End-to-end DNS, SSL, and AWS server administration',
    ],
  },
  {
    id: 'mz-peugeot-sss',
    title: 'Peugeot Myanmar & Super Seven Stars',
    description:
      'Automotive, e-commerce, and industrial corporate platforms built with React.js, Magento collaboration, SCSS, and REST APIs.',
    longDescription:
      'Contributed frontend architecture across the Super Seven Stars ecosystem including peugeot.com.mm, supersevenstars.com, sssindustrialdevelopment.com, safhi.com.sg, and the MZ Online Market React/Magento storefront. Focused on pixel-accurate mockup translation and responsive commerce flows.',
    category: 'Frontend',
    tags: ['React.js', 'ES6+', 'Magento 2', 'SCSS', 'Bootstrap'],
    liveUrl: 'https://peugeot.com.mm/',
    company: 'Super Seven Stars',
    region: 'Myanmar & Singapore',
    role: 'Front End Developer',
    year: '2020 – 2023',
    previewVariant: 'ecommerce',
    features: [
      'Responsive e-commerce components built with React.js and ES6+',
      'API-driven product listings and Magento storefront integration',
      'Close UI/UX designer collaboration from wireframes to production',
      'Cross-browser stability, performance support, and milestone delivery',
    ],
  },
  {
    id: 'abank-gbank-portals',
    title: 'A-Bank & G-Bank Myanmar Portals',
    description:
      'Enterprise banking websites developed with PHP, MySQL, WordPress, and hardened WHM/cPanel hosting for financial institutions.',
    longDescription:
      'Architected and maintained official web portals for A-Bank Myanmar (abank.com.mm) and G-Bank Myanmar (gbank.com.mm) at DataLink Myanmar. Delivered responsive PSD-to-code builds, secure server administration, client requirement workshops, and user documentation.',
    category: 'Systems',
    tags: ['PHP', 'MySQL', 'WHM / cPanel', 'SSL Security'],
    liveUrl: 'https://www.gbank.com.mm/',
    company: 'DataLink Myanmar',
    region: 'Myanmar',
    role: 'Web Developer',
    year: '2017 – 2020',
    previewVariant: 'banking',
    features: [
      'Custom PHP, MySQL, and WordPress builds from approved PSDs',
      'WHM, cPanel, DNS, and SSL administration for financial uptime',
      'Client requirement gathering, scoping, and hands-on staff training',
      'SEO setup with Google Analytics and Google Tag Manager',
    ],
  },
  {
    id: 'vigeo-retreats-phuket',
    title: 'Vigeo Retreats Phuket',
    description:
      'WordPress retreat booking and e-commerce website in Phuket, Thailand with integrated WooCommerce shopping cart and checkout workflows.',
    longDescription:
      'Built and customized Vigeo Retreats (vigeoretreats.com) for Phuket, Thailand on WordPress with full WooCommerce shopping cart functionality. Enables visitors to browse wellness retreat packages, manage cart selections, and complete bookings cleanly with responsive mobile design, performance optimization, and SEO structure.',
    category: 'Full Stack',
    tags: ['WordPress', 'WooCommerce', 'Shopping Cart', 'E-Commerce', 'SEO'],
    liveUrl: 'https://vigeoretreats.com/',
    company: 'Freelance Client',
    region: 'Phuket, Thailand',
    role: 'Full Stack WordPress Developer',
    year: '2025',
    previewVariant: 'ecommerce',
    features: [
      'WordPress website customized for wellness retreat packages in Phuket',
      'Full WooCommerce shopping cart, product configuration, and checkout flow',
      'Responsive mobile-first booking experience across devices',
      'Performance tuning, SSL security, and on-page SEO setup',
    ],
  },
];

function makeSite(
  rawUrl: string,
  name: string,
  region: LiveWebsite['region'],
  category: LiveWebsite['category'],
  subGroup: string
): LiveWebsite {
  const normalizedUrl = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
  const domain = normalizedUrl
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
  return { name, url: normalizedUrl, domain, region, category, subGroup };
}

// All 139 unique production websites from Eric's prompt, resume, and added projects
export const ALL_LIVE_WEBSITES: LiveWebsite[] = [
  // Flagship, Booking, Corporate & Directories (from prompt + resume)
  makeSite('https://perthbusandcoachcharter.com.au/', 'Perth Bus & Coach Charter (Headless CMS / REST API)', 'Flagship & Booking', 'Full Stack', 'Headless CMS & Booking'),
  makeSite('https://booking.mybus4u.com/', 'MyBus4U Booking Engine', 'Flagship & Booking', 'Full Stack', 'Headless CMS & Booking'),
  makeSite('https://mybus4u.com/', 'MyBus4U', 'Flagship & Booking', 'Full Stack', 'Headless CMS & Booking'),
  makeSite('https://thecoachcompany.com/', 'The Coach Company Global', 'Flagship & Booking', 'Systems', 'Flagship Brands'),
  makeSite('https://thecoachcompany.co.uk/', 'The Coach Company UK', 'Flagship & Booking', 'Systems', 'Flagship Brands'),
  makeSite('https://thecoachcompany.co.nz/', 'The Coach Company New Zealand', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://coachhire.com.au/', 'Coach Hire Australia', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://getabus.com.au/', 'GetABus Australia', 'Flagship & Booking', 'Systems', 'Headless CMS & Booking'),
  makeSite('https://lowcostselfdrive.com.au/', 'Low Cost Self-Drive Australia', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://ridevoova.com/', 'RideVoova', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://voovagroup.com/', 'Voova Group', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://coachhiredirectory.com/', 'Coach Hire Directory', 'Flagship & Booking', 'Backend', 'Directories & Blogs'),
  makeSite('https://blog.coachhire.directory/', 'Coach Hire Directory Blog', 'Flagship & Booking', 'Backend', 'Directories & Blogs'),
  makeSite('https://aclasscoachhire.co.uk/', 'A Class Coach Hire', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://aclasscorporatetravel.co.uk/', 'A Class Corporate Travel', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://cityminibusandcoachhire.co.uk/', 'City Minibus & Coach Hire', 'Flagship & Booking', 'Frontend', 'Flagship Brands'),
  makeSite('https://altontowers.thecoachcompany.com/', 'Alton Towers Coach Portal', 'Flagship & Booking', 'Systems', 'Partner Subdomains'),
  makeSite('https://edf.thecoachcompany.co.uk/', 'EDF Coach Portal', 'Flagship & Booking', 'Systems', 'Partner Subdomains'),
  makeSite('https://uob.thecoachcompany.co.uk/', 'University of Birmingham Portal', 'Flagship & Booking', 'Systems', 'Partner Subdomains'),
  makeSite('https://thelondoncoachcompany.co.uk/', 'The London Coach Company', 'Flagship & Booking', 'Frontend', 'Major UK Cities'),
  makeSite('https://thebirminghamcoachcompany.co.uk/', 'The Birmingham Coach Company', 'Flagship & Booking', 'Frontend', 'Major UK Cities'),
  makeSite('https://themanchestercoachcompany.co.uk/', 'The Manchester Coach Company', 'Flagship & Booking', 'Frontend', 'Major UK Cities'),

  // UK London Boroughs & Major UK Cities
  makeSite('thebarnetcoachcompany.co.uk', 'The Barnet Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thecroydoncoachcompany.co.uk/', 'The Croydon Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://theealingcoachcompany.co.uk/', 'The Ealing Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thenewhamcoachcompany.co.uk/', 'The Newham Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thebrentcoachcompany.co.uk/', 'The Brent Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thebromleycoachcompany.co.uk/', 'The Bromley Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thewandsworthcoachcompany.co.uk/', 'The Wandsworth Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thelambethcoachcompany.co.uk/', 'The Lambeth Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('https://thesouthwarkcoachcompany.co.uk/', 'The Southwark Coach Company', 'UK Coach Network', 'Frontend', 'London Boroughs'),
  makeSite('thewatfordcoachcompany.co.uk', 'The Watford Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('theoxfordcoachcompany.co.uk', 'The Oxford Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('thecoventrycoachcompany.co.uk', 'The Coventry Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('thesheffieldcoachcompany.co.uk', 'The Sheffield Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('thenewcastlecoachcompany.co.uk', 'The Newcastle Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('thenorwichcoachcompany.co.uk', 'The Norwich Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('thenottinghamcoachcompany.co.uk', 'The Nottingham Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),
  makeSite('theglasgowcoachcompany.co.uk', 'The Glasgow Coach Company', 'UK Coach Network', 'Frontend', 'Scotland'),
  makeSite('theedinburghcoachcompany.co.uk', 'The Edinburgh Coach Company', 'UK Coach Network', 'Frontend', 'Scotland'),
  makeSite('thereadingcoachcompany.co.uk', 'The Reading Coach Company', 'UK Coach Network', 'Frontend', 'UK Cities'),

  // UK Home Counties & Commuter Towns
  makeSite('https://theharrowcoachcompany.co.uk', 'The Harrow Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thestalbanscoachcompany.co.uk', 'The St Albans Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thehemelhempsteadcoachcompany.co.uk', 'The Hemel Hempstead Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thewelwyngardencitycoachcompany.co.uk', 'The Welwyn Garden City Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thesloughcoachcompany.co.uk', 'The Slough Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thelutoncoachcompany.co.uk', 'The Luton Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thehighwycombecoachcompany.co.uk', 'The High Wycombe Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://thestevenagecoachcompany.co.uk/', 'The Stevenage Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://theaylesburycoachcompany.co.uk/', 'The Aylesbury Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),
  makeSite('https://theharlowcoachcompany.co.uk/', 'The Harlow Coach Company', 'UK Coach Network', 'Frontend', 'Home Counties'),

  // AU Local Bus Hire & Travel Content Platforms
  makeSite('https://bankstownbushire.com.au/', 'Bankstown Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://blacktownbushire.com.au/', 'Blacktown Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://chatsworthbushire.com.au/', 'Chatsworth Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://craigleburnbushire.com.au/', 'Craigieburn Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://cranbournebushire.au/', 'Cranbourne Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://eppingbushire.com.au/', 'Epping Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://frankstonbushire.com.au/', 'Frankston Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://hopperscrossingbushire.com.au/', 'Hoppers Crossing Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://mascotbushire.com.au/', 'Mascot Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://pakenhambushire.com.au/', 'Pakenham Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://penrithbushire.com.au/', 'Penrith Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://pointcookbushire.com.au/', 'Point Cook Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://reservoirbushire.com.au/', 'Reservoir Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://tarneltbushire.com.au/', 'Tarneit Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://werribeebushire.com.au/', 'Werribee Bus Hire', 'AU Bus Hire & Travel', 'Frontend', 'Local Bus Hire'),
  makeSite('https://amazingdaysout.au/', 'Amazing Days Out AU', 'AU Bus Hire & Travel', 'Backend', 'Travel & Content'),
  makeSite('https://amazingbirminghamdaysout.com/', 'Amazing Birmingham Days Out', 'AU Bus Hire & Travel', 'Backend', 'Travel & Content'),
  makeSite('https://the-travel-blog.com/', 'The Travel Blog', 'AU Bus Hire & Travel', 'Backend', 'Travel & Content'),
  makeSite('https://amazingmanchesterdaysout.com/', 'Amazing Manchester Days Out', 'AU Bus Hire & Travel', 'Backend', 'Travel & Content'),
  makeSite('https://sydneyconnection.com.au/', 'Sydney Connection', 'AU Bus Hire & Travel', 'Frontend', 'Travel & Content'),
  makeSite('https://amazinglondondaysout.com/', 'Amazing London Days Out', 'AU Bus Hire & Travel', 'Backend', 'Travel & Content'),
  makeSite('https://news.donttravelempty.com/', "Don't Travel Empty News", 'AU Bus Hire & Travel', 'Backend', 'Travel & Content'),

  // AU Major Capitals & Resume AU Coach Brands
  makeSite('https://melbournecoachhire.com.au/', 'Melbourne Coach Hire', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://thesydneycoachcompany.com.au/', 'The Sydney Coach Company', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://theadelaidecoachcompany.com.au/', 'The Adelaide Coach Company', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://brisbanecoaches.com.au/', 'Brisbane Coaches', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://thecanberracoachcompany.com.au', 'The Canberra Coach Company', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://themelbournecoachcompany.com.au', 'The Melbourne Coach Company', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://theperthcoachcompany.com.au', 'The Perth Coach Company', 'AU Regional Network', 'Full Stack', 'Capital Cities'),
  makeSite('https://thehobartcoachcompany.com.au', 'The Hobart Coach Company', 'AU Regional Network', 'Frontend', 'Capital Cities'),
  makeSite('https://thedarwincoachcompany.com.au', 'The Darwin Coach Company', 'AU Regional Network', 'Frontend', 'Capital Cities'),

  // New South Wales (Regional)
  makeSite('https://thenewcastlecoachcompany.com.au', 'The Newcastle Coach Company AU', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thecentralcoastcoachcompany.com.au', 'The Central Coast Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thewollongongcoachcompany.com.au', 'The Wollongong Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('thealburywodongacoachcompany.com.au', 'The Albury-Wodonga Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thecoffsharbourcoachcompany.com.au', 'The Coffs Harbour Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thewaggawaggacoachcompany.com.au', 'The Wagga Wagga Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://theportmacquariecoachcompany.com.au', 'The Port Macquarie Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://theballinacoachcompany.com.au', 'The Ballina Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thetamworthcoachcompany.com.au', 'The Tamworth Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://theorangecoachcompany.com.au', 'The Orange Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thebowralmittagongcoachcompany.com.au', 'The Bowral-Mittagong Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thedubbocoachcompany.com.au', 'The Dubbo Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thenowrabomaderrycoachcompany.com.au', 'The Nowra-Bomaderry Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thebathurstcoachcompany.com.au', 'The Bathurst Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),
  makeSite('https://thelismorecoachcompany.com.au', 'The Lismore Coach Company', 'AU Regional Network', 'Frontend', 'NSW Regional'),

  // Victoria (Regional)
  makeSite('thegeelongcoachcompany.com.au', 'The Geelong Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('theballaratcoachcompany.com.au', 'The Ballarat Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('https://thebendigocoachcompany.com.au', 'The Bendigo Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('https://thesheppartoncoachcompany.com.au', 'The Shepparton Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('https://themilduracoachcompany.com.au', 'The Mildura Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('https://thewarraguldrouincoachcompany.com.au', 'The Warragul-Drouin Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('https://thetraralgonmorwellcoachcompany.com.au', 'The Traralgon-Morwell Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),
  makeSite('https://thewarrnamboolcoachcompany.com.au', 'The Warrnambool Coach Company', 'AU Regional Network', 'Frontend', 'VIC Regional'),

  // Western Australia & South Australia (Regional)
  makeSite('https://thebunburycoachcompany.com.au', 'The Bunbury Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),
  makeSite('https://thebusseltoncoachcompany.com.au', 'The Busselton Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),
  makeSite('https://thegeraldtoncoachcompany.com.au', 'The Geraldton Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),
  makeSite('https://thealbanycoachcompany.com.au', 'The Albany Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),
  makeSite('https://thekalgoorliecoachcompany.com.au', 'The Kalgoorlie Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),
  makeSite('https://themountgambiercoachcompany.com.au', 'The Mount Gambier Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),
  makeSite('https://thevictorharborcoachcompany.com.au', 'The Victor Harbor Coach Company', 'AU Regional Network', 'Frontend', 'WA & SA Regional'),

  // Tasmania (Regional)
  makeSite('https://thelauncestoncoachcompany.com.au', 'The Launceston Coach Company', 'AU Regional Network', 'Frontend', 'TAS Regional'),
  makeSite('https://thedevonportcoachcompany.com.au', 'The Devonport Coach Company', 'AU Regional Network', 'Frontend', 'TAS Regional'),

  // Queensland (Regional)
  makeSite('https://thesunshinecoastcoachcompany.com.au', 'The Sunshine Coast Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://thegoldcoastcoachcompany.com.au', 'The Gold Coast Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://thetownsvillecoachcompany.com.au/', 'The Townsville Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://thecairnscoachcompany.com.au/', 'The Cairns Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://thetoowoombacoachcompany.com.au/', 'The Toowoomba Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://themackaycoachcompany.com.au/', 'The Mackay Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://therockhamptoncoachcompany.com.au/', 'The Rockhampton Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://thebundabergcoachcompany.com.au/', 'The Bundaberg Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://theherveybaycoachcompany.com.au/', 'The Hervey Bay Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),
  makeSite('https://thegladstonecoachcompany.com.au/', 'The Gladstone Coach Company', 'AU Regional Network', 'Frontend', 'QLD Regional'),

  // TINL (Singapore) — from Resume
  makeSite('https://ototconsulting.com/', 'OTOT Consulting', 'Singapore (TINL)', 'Full Stack', 'Corporate'),
  makeSite('https://jt-group.sg/', 'JT Group (Job Board)', 'Singapore (TINL)', 'Full Stack', 'Recruitment Portal'),
  makeSite('https://www.iamageless.com.sg/ageless-medical', 'Ageless Medical', 'Singapore (TINL)', 'Backend', 'Healthcare & Custom Cart'),
  makeSite('https://www.iamageless.com.sg/ageless-medi-aesthetics', 'Ageless Medical Aesthetics', 'Singapore (TINL)', 'Backend', 'Healthcare & Custom Cart'),
  makeSite('https://bcair.co/', 'BC Air', 'Singapore (TINL)', 'Frontend', 'Services'),
  makeSite('https://ecocare.sg/', 'Eco Care', 'Singapore (TINL)', 'Frontend', 'Services'),
  makeSite('https://coolairsolution.com.sg/', 'Cool Air Solution', 'Singapore (TINL)', 'Frontend', 'Services'),
  makeSite('https://strategicwealth.sg/', 'SWO (Strategic Wealth)', 'Singapore (TINL)', 'Frontend', 'Finance'),

  // Super Seven Stars & DataLink Myanmar — from Resume
  makeSite('https://supersevenstars.com/', 'Super Seven Stars (SSS)', 'Myanmar (SSS & DataLink)', 'Frontend', 'Super Seven Stars'),
  makeSite('https://peugeot.com.mm/', 'Peugeot Myanmar', 'Myanmar (SSS & DataLink)', 'Frontend', 'Super Seven Stars'),
  makeSite('https://sssindustrialdevelopment.com/', 'SSS Industrial Development', 'Myanmar (SSS & DataLink)', 'Frontend', 'Super Seven Stars'),
  makeSite('https://safhi.com.sg/', 'SAFHI International Trading', 'Myanmar (SSS & DataLink)', 'Frontend', 'Super Seven Stars'),
  makeSite('http://abank.com.mm/', 'A-Bank Myanmar', 'Myanmar (SSS & DataLink)', 'Systems', 'Banking (DataLink)'),
  makeSite('https://www.gbank.com.mm/', 'G-Bank Myanmar', 'Myanmar (SSS & DataLink)', 'Systems', 'Banking (DataLink)'),

  // Thailand (Phuket)
  makeSite('https://vigeoretreats.com/', 'Vigeo Retreats (WooCommerce)', 'Thailand (Phuket)', 'Full Stack', 'WordPress · WooCommerce'),
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'headless-cms-rest-api-charter',
    title: 'Building a Headless CMS & REST API Architecture for Charter Websites',
    excerpt:
      'Lessons from architecting Perth Bus & Coach Charter: decoupling content management from frontend delivery for speed, flexibility, and multi-region SEO.',
    content: `### Why Decouple Content from Presentation?

When managing dozens of transport and charter hire websites across the UK and Australia, traditional monolithic templates quickly become difficult to scale. On projects like **Perth Bus & Coach Charter**, adopting a Headless CMS backed by a clean REST API solves both editorial flexibility and frontend performance.

---

### 1. Structured Content Models

Separating routes, vehicle capacities, pricing hints, and FAQ entries into structured CMS fields ensures consistent data contracts across every page:

\`\`\`json
{
  "slug": "perth-airport-coach-charter",
  "serviceType": "Airport Transfers",
  "fleetRange": "12 – 57 Seater Coaches",
  "schemaType": "LocalBusiness",
  "ctaLabel": "Request Instant Quote"
}
\`\`\`

### 2. Fast REST API Caching & Schema Injection

By serving structured payloads from cached REST endpoints, the frontend renders crisp landing pages quickly while automatically generating JSON-LD structured data for search visibility.

### 3. Editorial & Developer Velocity

Marketing teams update copy, locations, and promotions directly in the Headless CMS without waiting for code deployments—while engineering retains full control over accessibility, Core Web Vitals, and component architecture.`,
    category: 'Full Stack',
    tags: ['Headless CMS', 'REST API', 'Architecture'],
    date: 'June 2026',
    readTime: '5 min read',
    author: 'Tin Myo Win (Eric)',
  },
  {
    id: 'technical-seo-core-web-vitals',
    title: 'Technical SEO at Scale: Managing Core Web Vitals Across 100+ Domains',
    excerpt:
      'Practical workflows using Search Console, Screaming Frog, Ahrefs, and server-level tuning to protect LCP, INP, CLS, and crawl budgets.',
    content: `### The Reality of Multi-Site SEO Governance

Running a single website fast is straightforward. Keeping over 100 regional coach and bus hire domains indexed, healthy, and converting across the UK, Australia, and New Zealand requires disciplined systems thinking.

---

### 1. Crawl Budget & Indexing Hygiene

Using Screaming Frog, Ahrefs, SEMrush, and Google Search Console, prioritize removing:
- Redirect loops and unnecessary chains
- Broken internal links across regional city pages
- Conflicting canonical tags and duplicate metadata
- Outdated XML sitemaps and misconfigured robots.txt rules

### 2. Protecting LCP, INP & CLS

Audit production templates regularly with PageSpeed Insights and GTmetrix:
- Compress hero assets and declare explicit dimensions to prevent layout shift (CLS)
- Defer non-critical scripts to keep interaction latency low (INP)
- Leverage browser caching, asset minification, and clean CSS delivery

### 3. SSR vs SSG Decisions

For modern React and Next.js platforms, choosing Server-Side Rendering (SSR) or Static Site Generation (SSG) guarantees search crawlers receive complete HTML immediately—preserving organic visibility alongside rich JSON-LD schema.`,
    category: 'Technical SEO',
    tags: ['Core Web Vitals', 'SSR / SSG', 'Schema'],
    date: 'May 2026',
    readTime: '6 min read',
    author: 'Tin Myo Win (Eric)',
  },
  {
    id: 'ai-assisted-web-workflows',
    title: 'Accelerating Web Engineering with Claude & OpenAI Codex Workflows',
    excerpt:
      'How AI-assisted coding, automated debugging, and structured refactoring improve delivery speed while keeping production quality strict.',
    content: `### Practical AI Integration for Web Teams

Modern AI development tools such as **Claude** and **OpenAI Codex** transform how experienced web developers approach repetitive maintenance, schema generation, and multi-site migrations.

---

### 1. Schema & Audit Automation

Instead of hand-authoring repetitive JSON-LD blocks or checking dozens of redirect maps manually, AI-assisted scripts help validate structures, catch edge cases, and generate clean documentation faster.

### 2. Debugging & Performance Refactoring

Using AI assistants alongside human code review makes it easier to spot render-blocking assets, tighten TypeScript/JavaScript (ES6+) utilities, and standardize responsive CSS patterns across WordPress, React, and custom PHP/MySQL stacks.

### 3. Human Judgment Remains Essential

Every optimization is still verified against real Core Web Vitals metrics, Search Console indexing reports, and production user flows—combining speed with over 9 years of hands-on web engineering judgment.`,
    category: 'Engineering',
    tags: ['Claude', 'OpenAI Codex', 'Automation'],
    date: 'April 2026',
    readTime: '4 min read',
    author: 'Tin Myo Win (Eric)',
  },
];

export function shuffleItems<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
