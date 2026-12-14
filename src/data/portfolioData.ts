import { Project, DesignItem, ARLens, SkillNode, ServiceItem, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: 'ABDUL QABID SIAKA',
  shortName: 'Abdul Qabid',
  titles: 'Computer Science & Engineering Graduate | Software Engineer @ Juni Ghana Limited | Full-Stack Developer | Graphic Designer | AR Creator',
  positioning: 'Creative Technologist & Software Engineer',
  brandStatement: 'I BUILD. I DESIGN. I CREATE EXPERIENCES.',
  tagline: 'Turning complex engineering into accessible, visual, and intelligent reality.',
  location: 'Accra, Ghana 🇬🇭',
  phone: '020 613 6004',
  whatsappNumber: '+233 25 703 0060',
  portfolioUrl: 'https://aqsmyportfolio.vercel.app',
  email: 'siakaabdulqabid@gmail.com',
  github: 'https://github.com/alqabid',
  linkedin: 'https://www.linkedin.com/in/abdulqabidsiaka/',
  snapchat: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg',
  snapchatCreator: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg',
  snapchatAccount: 'https://www.snapchat.com/add/big_qabid?share_id=Y2N5s5T8SAGlHF13qzE7qA&locale=en_GH',
  snapchatHandle: 'big_qabid',
  whatsapp: 'https://wa.me/233257030060', // direct WhatsApp link: +233 25 703 0060
  availability: 'National Service Software Engineer @ Juni Ghana Limited | Open for Scalable Software & High-Impact Digital Products',
  currentRole: {
    company: 'JUNI GHANA LIMITED',
    role: 'National Service Personnel | Software Engineer',
    period: 'October 2026 – Present',
    location: 'Accra, Ghana',
    industry: 'FinTech / Software Development'
  },
  bio: `Computer Science & Engineering graduate and Software Developer currently undertaking National Service at Juni Ghana Limited, with practical exposure to software development in a FinTech environment.

Experienced in web application development, frontend engineering, API integration, UI/UX design, graphic design, artificial intelligence and digital product development. Proficient in modern development technologies including React, JavaScript, TypeScript, Vite, HTML, CSS, Python and FastAPI, with additional programming experience in Java, C++, C#, PHP and SQL.

Combines software engineering knowledge with strong creative capabilities in web design, graphic design and digital content creation. An advanced Canva designer with experience creating professional marketing materials, promotional graphics, social media content and visual brand assets. Also proficient in Affinity, Figma and Snapchat Lens Studio for graphic design, interface design and augmented-reality content creation.

Entrepreneurial and product-oriented, with experience co-founding digital products, developing software projects and applying AI tools and prompt engineering to accelerate development, research, prototyping and problem-solving.

Interested in building scalable digital products and using technology, creativity and innovation to solve practical business and societal challenges.`,
  equation: {
    part1: 'ENGINEERING (React, TypeScript, Python, FastAPI)',
    part2: 'DESIGN & AI (Canva, Figma, Prompt Engineering)',
    part3: 'AR (Lens Studio & 3D Shaders)',
    result: 'CREATIVE TECHNOLOGIST & SOFTWARE ENGINEER'
  }
};

export const BUILD_PROJECTS: Project[] = [
  {
    id: 'medvision',
    title: 'MedVision',
    category: 'build',
    subtitle: 'AI-Powered Medical Image Diagnosis · Final-Year Team Project',
    tagline: 'Automated Chest X-ray & Chest CT analysis with Grad-CAM explainability and clinical reports.',
    description: 'Developed a web-based AI-assisted medical imaging platform supporting automated analysis of Chest X-ray and Chest CT scans, with Grad-CAM visualisation, patient records, and downloadable clinical reports.',
    problem: 'Radiologist shortages and heavy clinical workloads can delay interpretation of Chest X-rays and Chest CT scans for pneumonia and lung cancer subtypes, where rapid, explainable screening is critical.',
    solution: 'Co-developed a full-stack AI medical imaging platform combining TensorFlow/Keras MobileNetV2 models for Chest X-ray and Chest CT scans, Grad-CAM visual explainability, FastAPI + PostgreSQL backend services, and an interactive React + TypeScript clinical workflow with patient records and downloadable reports.',
    architecture: [
      'Frontend: React + TypeScript with interactive imaging workflows, Grad-CAM overlays, and patient record views',
      'Backend API: Python & FastAPI powering inference pipelines, clinical report generation, and API services',
      'AI Models: TensorFlow/Keras & MobileNetV2 for Chest X-ray (3-class) and Chest CT (4-class) classification + Grad-CAM',
      'Database & Hosting: PostgreSQL for patient records & diagnostics; Vercel deployment'
    ],
    features: [
      'AI-assisted Chest X-ray classification for bacterial pneumonia, viral pneumonia, and normal cases',
      'Chest CT scan analysis covering Adenocarcinoma, Squamous Cell Carcinoma, Large Cell Carcinoma, and healthy lung tissue',
      'Grad-CAM visualisation highlighting image regions influencing AI predictions',
      'Interactive imaging workflows, patient records, and downloadable clinical reports',
      'Full-stack frontend and backend architecture design and development'
    ],
    technologies: ['Python', 'TensorFlow/Keras', 'MobileNetV2', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL'],
    metrics: [
      { label: 'Modalities', value: 'X-Ray & CT' },
      { label: 'Explainability', value: 'Grad-CAM' },
      { label: 'Type', value: 'Team Project' }
    ],
    previewType: 'interactive',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fmedvision1.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#111111',
    role: 'Final-Year Project | Team Project',
    liveUrl: 'https://medvision1.vercel.app/',
    githubUrl: 'https://github.com/alqabid/Medvision-web'
  },
  {
    id: 'proof2pay',
    title: 'Proof2Pay',
    category: 'build',
    subtitle: 'Startup · Work-to-Verified-Experience Platform (In Active Development)',
    tagline: 'Turn verified online work into real income and credible CV experience.',
    description: 'Building Proof2Pay, a startup connecting talent with real online tasks that convert every completed deliverable into verified proof of work, real income, and credible CV experience.',
    problem: 'Graduates and emerging talent face a catch-22 where entry-level roles demand prior experience, while freelance/online work often lacks structured verification for employers.',
    solution: 'Designing and engineering Proof2Pay end-to-end — enabling users to complete real online tasks, earn payouts, and automatically build a verified proof-of-work portfolio for their CV.',
    architecture: [
      'Frontend: React + TypeScript with responsive editorial product UI and task workflows',
      'Verification Engine: Structured deliverable tracking converting completed tasks into verified CV proof',
      'Payments & Payouts: Integrated workflow supporting real income for completed online work',
      'Deployment: Continuous iteration and live staging on Vercel (proof2pay.vercel.app)'
    ],
    features: [
      'Verified online work tasks that build real, employer-ready CV experience',
      'End-to-end task completion, verification, and payout workflow',
      'Clean, high-trust talent & portfolio presentation',
      'Active startup product iteration with live feedback loop on Vercel'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Product Design', 'Vercel'],
    metrics: [
      { label: 'Status', value: 'Startup · Building' },
      { label: 'Focus', value: 'Work & Proof' },
      { label: 'Role', value: 'Founder & Engineer' }
    ],
    previewType: 'interactive',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fproof2pay.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#84CC16',
    role: 'Founder & Full-Stack Engineer',
    liveUrl: 'https://proof2pay.vercel.app/',
    githubUrl: 'https://github.com/alqabid/Proof2Pay'
  },
  {
    id: 'qab-studio',
    title: 'QAB Studio',
    category: 'build',
    subtitle: 'AI-Powered YouTube Content Production & Automation Platform (Active Dev)',
    tagline: 'Automating YouTube research, clipping, news, documentaries, 2D cartoons, and publishing in one dashboard.',
    description: 'QAB Studio is a personal AI-powered content production platform designed to automate and simplify the YouTube content creation process—from research and content discovery to video production, rendering, and publishing—with a self-healing GitHub Actions backend.',
    problem: 'Handling research, clipping, scripting, voiceovers, video editing, and YouTube publishing manually across separate tools slows down consistent multi-format content production.',
    solution: 'Built a unified production dashboard integrating Smart Video & Movie Clipping, Automated News Production, AI Documentary Studio, 2D Cartoon Studio, YouTube Data API v3 publishing, and a self-healing GitHub Actions backend that diagnoses errors, attempts fixes, and runs tests.',
    architecture: [
      'Dashboard & Rendering: React frontend on Vercel paired with Remotion, FFmpeg, yt-dlp, and Deno media pipelines',
      'AI & Audio Intelligence: Gemini for research & scripting, Whisper/Groq for fast transcription, captioning & translation',
      'Automated Publishing: Direct YouTube Data API v3 integration pushing Shorts and long-form uploads to @qabid1',
      'Self-Healing Backend: Experimental GitHub Actions pipeline that analyses workflow errors, attempts code fixes, and runs recovery tests'
    ],
    features: [
      'Smart Video & Movie Clipping: Finds key moments, extracts clips, translates captions, and formats vertical Shorts',
      'Automated News Production: Monitors trending topics, researches stories, sources footage, and generates voiced videos',
      'AI Documentary & 2D Cartoon Studios: Researches & verifies sources for documentaries and experiments with lip-synced 2D animation',
      'Self-Healing Automation & Publishing: Automated YouTube publishing plus GitHub Actions error analysis and recovery'
    ],
    technologies: ['React', 'Vercel', 'GitHub Actions', 'Remotion', 'FFmpeg', 'yt-dlp', 'Deno', 'Whisper/Groq', 'Gemini', 'YouTube Data API v3'],
    metrics: [
      { label: 'Status', value: 'Active Dev' },
      { label: 'Workflows', value: '4 Studios' },
      { label: 'Channel', value: '@qabid1' }
    ],
    previewType: 'interactive',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fqab-studio-sage.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#111111',
    role: 'Creator & Full-Stack AI Engineer',
    liveUrl: 'https://qab-studio-sage.vercel.app/',
    githubUrl: 'https://github.com/alqabid'
  },
  {
    id: 'wonkyendi',
    title: 'Wonkyendi',
    category: 'build',
    subtitle: 'Football Gaming Application · Personal Project | Ongoing Development',
    tagline: 'Engaging digital football gaming experience built for intuitive, interactive play.',
    description: 'Developing a football-themed gaming application focused on delivering an engaging digital football experience. Responsible for product concept development, UI/UX design, and application development, with an emphasis on creating an intuitive and interactive user experience.',
    problem: 'Many web-based football games feel cluttered or sluggish on mobile and desktop browsers, lacking smooth interactive controls and modern sports presentation.',
    solution: 'Designing and developing Wonkyendi end-to-end — from original product concept and crisp sports UI/UX to responsive interactive gameplay architecture deployed on Vercel.',
    architecture: [
      'Product & Concept: End-to-end game loop design, user journeys, and football-themed mechanics',
      'UI/UX Design: Intuitive, high-contrast interactive sports interface crafted for quick engagement',
      'Frontend Stack: Modern web application architecture with responsive state & animation handling',
      'Deployment: Continuous delivery via Vercel Edge Network (Ongoing Development)'
    ],
    features: [
      'Engaging football-themed interactive gameplay experience',
      'Intuitive, mobile-friendly sports UI/UX designed for immediate playability',
      'Responsive state-driven interactions and real-time visual feedback',
      'Active iterative development with regular feature updates on Vercel'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Interactive Web App', 'Vercel'],
    metrics: [
      { label: 'Status', value: 'Ongoing Dev' },
      { label: 'Category', value: 'Football Game' },
      { label: 'Role', value: 'Creator & Dev' }
    ],
    previewType: 'interactive',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fwonkyendi.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#10B981',
    role: 'Product Concept, UI/UX & Application Developer',
    liveUrl: 'https://wonkyendi.vercel.app',
    githubUrl: 'https://github.com/alqabid'
  },
  {
    id: 'ugogo',
    title: 'UGOGO / YUGOGOO',
    category: 'build',
    subtitle: 'Location-Based Social & Discovery Platform (In Production)',
    tagline: 'Seamlessly connecting users with local events, experiences, and hotspots.',
    description: 'UGOGO / YUGOGOO is an in-production location-based social platform designed to seamlessly connect users with local events and experiences, powered by React, TypeScript, FastAPI, and PostgreSQL.',
    problem: 'Navigating urban centers, finding nearby happenings, and securing verified event tickets is often fragmented across uncoordinated social feeds and manual payment channels.',
    solution: 'Spearheaded product direction and lifecycle management, architecting the responsive React/TypeScript/Tailwind CSS frontend and engineering the FastAPI + PostgreSQL backend to handle user data and geospatial querying efficiently.',
    architecture: [
      'Frontend: React + TypeScript + Tailwind CSS + Vite with geospatial indexing',
      'Backend: FastAPI & PostgreSQL for high-throughput user data & location queries',
      'Workflows: Generative AI & rapid prototyping workflows for accelerated UX planning',
      'Deployment: Vercel Cloud CDN with edge optimization'
    ],
    features: [
      'Interactive localized mapping and spot discovery',
      'Fast responsive search indexing for nearby venues and points of interest',
      'Dynamic event discovery and ticketing pass verification',
      'Mobile-first touch optimized navigation controls'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'GenAI Workflows', 'Vercel'],
    metrics: [
      { label: 'Status', value: 'In Production' },
      { label: 'Frontend Stack', value: 'React + TS' },
      { label: 'Backend Stack', value: 'FastAPI + SQL' }
    ],
    previewType: 'interactive',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fugogo.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#B9F5D0',
    role: 'Co-founder & Product Lead',
    liveUrl: 'https://ugogo.vercel.app/',
    githubUrl: 'https://github.com/alqabid/uGOGO2'
  },
  {
    id: 'yugogoo',
    title: 'Yugogoo Platform',
    category: 'build',
    subtitle: 'Location-Based Event Discovery & Social Ticketing',
    tagline: 'Discover what is happening nearby with real-time geospatial feeds.',
    description: 'Yugogoo is a vibrant live platform bridging event organizers and attendees through geo-clustered discovery, automated dynamic QR ticketing, and interactive attendee heatmaps.',
    problem: 'Community gatherings and cultural events often suffer from fragmented discovery across disparate WhatsApp groups and social feeds with cumbersome payment links.',
    solution: 'Engineered a unified location-first platform where users discover curated events on an interactive map, reserve tickets with mobile money integration, and connect with attendees before stepping through the door.',
    architecture: [
      'Frontend: React + TypeScript + Motion with mobile-optimized map interfaces',
      'Backend: FastAPI & PostgreSQL with geospatial indexing',
      'Deployment: Vercel Cloud CDN with edge optimization',
      'Ticketing: Cryptographically signed QR generation for fast offline-capable venue check-ins'
    ],
    features: [
      'Real-time proximity filtering (5km, 15km, 50km radius)',
      'Instant digital ticket wallet with offline QR scanning',
      'Organizer dashboard with ticket tier analytics and live attendee check-in counts',
      'Social RSVP circles and integrated calendar syncing'
    ],
    technologies: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'QR Engine', 'Vercel'],
    metrics: [
      { label: 'Active Events Hosted', value: '120+' },
      { label: 'Ticket Scan Latency', value: '< 150ms' },
      { label: 'User Satisfaction', value: '98%' }
    ],
    previewType: 'interactive',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fyugogoo-website.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#A9DDFF',
    role: 'Co-founder & Product Lead',
    liveUrl: 'https://yugogoo-website.vercel.app/',
    githubUrl: 'https://github.com/alqabid/uGOGO2'
  },
  {
    id: 'grandiose-glam',
    title: 'Grandiose Glam',
    category: 'build',
    subtitle: 'Luxury Beauty & Glamour Digital E-Commerce Storefront',
    tagline: 'High-converting luxury cosmetics boutique with editorial aesthetics.',
    description: 'Grandiose Glam is a premium e-commerce and brand experience platform built for modern beauty aficionados, featuring curated product catalogs, high-conversion product showcases, and responsive checkout funnels.',
    problem: 'Boutique beauty brands often suffer from clunky template-based storefronts that fail to convey high-end brand prestige or convert social media traffic.',
    solution: 'Engineered a bespoke digital boutique featuring fluid micro-interactions, rich product galleries, mobile-first quick cart previews, and streamlined order flows.',
    architecture: [
      'Frontend: React + TypeScript + Modern CSS with luxury design tokens',
      'E-Commerce Flows: Optimized cart state management and checkout integration',
      'Performance: Responsive WebP asset loading with layout shift prevention',
      'Deployment: Vercel Global Edge Network'
    ],
    features: [
      'Editorial luxury product showcase with high-res zoom and detail breakdowns',
      'Frictionless slide-out shopping cart with real-time price tallying',
      'High-impact visual branding aligned with luxury cosmetics standards',
      'Seamless multi-device responsiveness across smartphones, tablets, and desktops'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Figma Tokens', 'Vercel', 'E-Commerce UX'],
    metrics: [
      { label: 'Mobile Conversion', value: '+32%' },
      { label: 'Cart Abandonment', value: '-18%' },
      { label: 'Asset Load Time', value: '< 1.1s' }
    ],
    previewType: 'image',
    previewUrl: 'https://api.microlink.io?url=https%3A%2F%2Fgrandioseglam.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
    accentColor: '#FFB7D5',
    role: 'Lead UI/UX & Web Developer',
    liveUrl: 'https://grandioseglam.vercel.app/',
    githubUrl: 'https://github.com/alqabid'
  },
  {
    id: 'student-records',
    title: 'Student Record Management',
    category: 'build',
    subtitle: 'Java Desktop Application (OOP Architecture)',
    tagline: 'Strict Object-Oriented application for student lifecycle management.',
    description: 'Applied strict Object-Oriented Programming (OOP) principles to construct a robust Java desktop application ensuring secure storage, retrieval, and lifecycle management of student academic data.',
    problem: 'Academic institutions require reliable, strictly typed desktop software to securely record, validate, and query student performance and personal records without corruption.',
    solution: 'Constructed an OOP-governed Java application implementing encapsulation, inheritance, polymorphism, and input validation routines for consistent data manipulation.',
    architecture: [
      'Language: Java (SE)',
      'Paradigm: Object-Oriented Programming (OOP)',
      'Data Layer: Structured file persistence & validation routines',
      'Tooling: NetBeans / VS Code / JVM'
    ],
    features: [
      'Encapsulated student entities with strict validation',
      'Dynamic record searching, updating, and transcript calculation',
      'Exception handling to protect against malformed data',
      'Modular class hierarchies for faculty and student role segregation'
    ],
    technologies: ['Java', 'OOP', 'NetBeans', 'Data Structures', 'File I/O'],
    metrics: [
      { label: 'Paradigm', value: 'Strict OOP' },
      { label: 'Language', value: 'Java SE' },
      { label: 'Platform', value: 'Desktop App' }
    ],
    previewType: 'image',
    previewUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    accentColor: '#FFF35C',
    role: 'Software Developer',
    githubUrl: 'https://github.com/alqabid'
  },
  {
    id: 'music-player-app',
    title: 'Music Player Application',
    category: 'build',
    subtitle: 'C# | Data Structures & Algorithms Playback System',
    tagline: 'Queue Abstract Data Type with Linear Search & Bubble Sort algorithms.',
    description: 'Engineered a C# playback system utilizing the Queue Abstract Data Type (ADT), integrating Linear Search and Bubble Sort algorithms for efficient media processing and playlist querying.',
    problem: 'Media playback applications require deterministic playlist sequencing, efficient track sorting, and reliable searching mechanisms across large track libraries.',
    solution: 'Implemented custom Queue data structures in C# alongside algorithmic search and sorting modules to ensure FIFO track sequencing and fast library sorting by title, artist, or duration.',
    architecture: [
      'Language: C# (.NET)',
      'Data Structures: Queue Abstract Data Type (ADT), Linked Lists',
      'Algorithms: Linear Search & Bubble Sort',
      'Tooling: Visual Studio / VS Code'
    ],
    features: [
      'FIFO Track sequencing using custom Queue implementation',
      'Bubble Sort algorithm for multi-attribute playlist sorting',
      'Linear search engine for rapid track query retrieval',
      'Interactive playback controls (Play, Pause, Enqueue, Skip)'
    ],
    technologies: ['C#', '.NET', 'Data Structures', 'Algorithms', 'Queue ADT'],
    metrics: [
      { label: 'Core ADT', value: 'Queue (FIFO)' },
      { label: 'Algorithms', value: 'Search & Sort' },
      { label: 'Language', value: 'C# / .NET' }
    ],
    previewType: 'image',
    previewUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    accentColor: '#C9B8FF',
    role: 'Software Developer',
    githubUrl: 'https://github.com/alqabid'
  }
];

export const DESIGN_ITEMS: DesignItem[] = [
  {
    id: 'design-adk-western-bakery-logo',
    title: 'ADK Western Bakery — Brand Logo & Mascot',
    category: 'logos',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-33.jpg',
    tags: ['logo', 'branding', 'mascot', 'bakery', 'adk'],
    description: 'Warm illustrated baker mascot logo and wordmark for ADK Western Bakery ("Quality in Every Slice").'
  },
  {
    id: 'design-adk-takoradi-launch',
    title: 'ADK Western Bakery — Coming to Takoradi',
    category: 'flyers',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva'],
    imageUrl: '/design/design-34.jpg',
    tags: ['flyer', 'launch', 'takoradi', 'bakery', 'adk'],
    description: 'Launch announcement flyer for ADK Western Bakery expanding to Takoradi with bold typography and contact CTA.'
  },
  {
    id: 'design-continental-christmas',
    title: 'Continental Money Transfer — Merry Christmas',
    category: 'social',
    clientOrProject: 'Continental Money Transfer',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-35.jpg',
    tags: ['social', 'fintech', 'christmas', 'festive', 'continental'],
    description: 'Festive holiday campaign graphic for Continental Money Transfer featuring floating notification cards and cheerful lifestyle imagery.'
  },
  {
    id: 'design-junipay-christmas',
    title: 'Junipay — Season of Joy Merry Christmas',
    category: 'social',
    clientOrProject: 'Juni Ghana Limited · Junipay',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-39.jpg',
    tags: ['social', 'fintech', 'christmas', 'junipay', 'festive'],
    description: 'Holiday greeting visual for Junipay celebrating seamless payments and festive cheer with 3D ornaments and rich crimson depth.'
  },
  {
    id: 'design-adk-tell-a-friend',
    title: 'ADK Western Bakery — Tell a Friend',
    category: 'social',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva'],
    imageUrl: '/design/design-36.jpg',
    tags: ['social', 'campaign', 'bakery', 'takoradi', 'adk'],
    description: 'Social teaser post featuring a branded kraft bread bag and glassmorphic callout overlays for ADK Western Bakery.'
  },
  {
    id: 'design-adk-fresh-from-oven',
    title: 'ADK Western Bakery — Fresh From the Oven',
    category: 'social',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva'],
    imageUrl: '/design/design-37.jpg',
    tags: ['social', 'lifestyle', 'bakery', 'adk'],
    description: 'Conversational lifestyle social graphic highlighting soft, warm loaves fresh from the oven.'
  },
  {
    id: 'design-adk-wait-did-you-hear',
    title: 'ADK Western Bakery — Coming This Saturday',
    category: 'social',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva'],
    imageUrl: '/design/design-38.jpg',
    tags: ['social', 'teaser', 'takoradi', 'bakery', 'adk'],
    description: 'Word-of-mouth campaign visual building anticipation for ADK Western Bakery’s Saturday arrival in Takoradi.'
  },
  {
    id: 'design-adk-want-breads-dark',
    title: 'ADK Western Bakery — You Want Breads? (Dark Edition)',
    category: 'flyers',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva'],
    imageUrl: '/design/design-40.jpg',
    tags: ['flyer', 'promo', 'bakery', 'takoradi', 'adk'],
    description: 'Rich espresso-brown promotional flyer for ADK Western Bakery showcasing artisanal loaves and direct ordering details.'
  },
  {
    id: 'design-adk-want-breads-light',
    title: 'ADK Western Bakery — You Want Breads? (Warm Edition)',
    category: 'flyers',
    clientOrProject: 'ADK Western Bakery',
    tools: ['Canva'],
    imageUrl: '/design/design-41.jpg',
    tags: ['flyer', 'promo', 'bakery', 'takoradi', 'adk'],
    description: 'Warm golden-cream promotional flyer variant for ADK Western Bakery with high-contrast ordering bar.'
  },
  {
    id: 'design-proof2pay-founder-poster',
    title: 'Proof2Pay — Skills & Portfolios Over Experience',
    category: 'posters',
    clientOrProject: 'Proof2Pay Africa',
    tools: ['Affinity', 'Canva'],
    imageUrl: '/design/design-32.jpg',
    tags: ['poster', 'startup', 'fintech', 'proof2pay'],
    description: 'Founder campaign poster for Proof2Pay Africa highlighting milestone escrow and verified Proof of Work.'
  },
  {
    id: 'design-larruso-vapour-thumb',
    title: 'Fun Corner — Larruso Vapour',
    category: 'thumbnails',
    clientOrProject: 'Fun Corner YouTube',
    tools: ['Affinity', 'Canva'],
    imageUrl: '/design/design-30.jpg',
    tags: ['thumbnail', 'youtube', 'high-ctr', 'entertainment'],
    description: 'High-CTR YouTube thumbnail featuring bold 3D typography, social proof collage, and focal subject compositing.'
  },
  {
    id: 'design-come-with-chow',
    title: 'Come with Chow — Aku Sika Agyarko Nora',
    category: 'flyers',
    clientOrProject: 'UMaT SRC · Essikado',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-31.jpg',
    tags: ['flyer', 'event', 'umat', 'src'],
    description: 'Vibrant food & campus engagement event flyer for UMaT Essikado SRC campaign.'
  },
  {
    id: 'design-proof2pay-office',
    title: 'Proof2Pay — Step Into Any Office',
    category: 'posters',
    clientOrProject: 'Proof2Pay',
    tools: ['Affinity', 'Canva'],
    imageUrl: '/design/design-01.jpg',
    tags: ['poster', 'campaign', 'fintech', 'proof2pay'],
    description: 'High-impact promotional poster for Proof2Pay highlighting verified online work experience.'
  },
  {
    id: 'design-jupay-transfer',
    title: 'Jupay — Send Money to Ghana & Beyond',
    category: 'flyers',
    clientOrProject: 'Jupay Money Transfer',
    tools: ['Affinity', 'Canva'],
    imageUrl: '/design/design-25.jpg',
    tags: ['flyer', 'fintech', 'jupay', 'marketing'],
    description: 'FinTech promotional flyer for Jupay cross-border mobile wallet and bank transfers.'
  },
  {
    id: 'design-junipay-dev',
    title: 'Junipay — Developer Incentive Programme',
    category: 'flyers',
    clientOrProject: 'Junipay',
    tools: ['Affinity', 'Figma'],
    imageUrl: '/design/design-26.jpg',
    tags: ['flyer', 'fintech', 'junipay', 'developer'],
    description: 'Editorial product flyer showcasing Junipay API integration rewards for developers.'
  },
  {
    id: 'design-dc-laptops',
    title: 'DC Laptops — Campus Laptop Plug',
    category: 'flyers',
    clientOrProject: 'DC Laptops',
    tools: ['Affinity', 'Canva'],
    imageUrl: '/design/design-29.jpg',
    tags: ['flyer', 'tech', 'ecommerce', 'promo'],
    description: 'Promotional product flyer with QR code and campus locations for DC Laptops.'
  },
  {
    id: 'design-usag-ahmed-1',
    title: 'Ahmed Dawud Mohammed — USAG General Secretary',
    category: 'flyers',
    clientOrProject: 'USAG Hopeful ’26',
    tools: ['Canva'],
    imageUrl: '/design/design-05.jpg',
    tags: ['flyer', 'campaign', 'editorial', 'usag'],
    description: 'Monochrome and amber editorial campaign flyer for USAG General Secretary candidate.'
  },
  {
    id: 'design-usag-ahmed-2',
    title: 'Ahmed Dawud Mohammed #2 — USAG Campaign',
    category: 'flyers',
    clientOrProject: 'USAG Hopeful ’26',
    tools: ['Canva'],
    imageUrl: '/design/design-07.jpg',
    tags: ['flyer', 'campaign', 'ballot', 'usag'],
    description: 'Ballot #2 campaign flyer featuring bold typography and high-contrast monochrome portrait.'
  },
  {
    id: 'design-fatawu-asiya-flyer',
    title: 'Fatawu Weds Asiya — FA Forever 2026',
    category: 'flyers',
    clientOrProject: 'FA Forever 2026',
    tools: ['Affinity', 'Canva'],
    imageUrl: '/design/design-06.jpg',
    tags: ['flyer', 'wedding', 'event', '3d-type'],
    description: 'Celebratory wedding flyer with custom 3D glossy lettering and Arabic calligraphy.'
  },
  {
    id: 'design-yugogoo-showcase',
    title: 'Yugogoo — App Icon & Wordmark Showcase',
    category: 'branding',
    clientOrProject: 'Yugogoo Platform',
    tools: ['Affinity', 'Figma'],
    imageUrl: '/design/design-08.jpg',
    tags: ['logo', 'branding', 'app-icon', 'yugogoo'],
    description: 'Complete brand identity showcase featuring the Yugogoo wordmark and iOS app icon mockup.'
  },
  {
    id: 'design-yugogoo-mark-light',
    title: 'Yugogoo — Location Pin Mark (Light)',
    category: 'branding',
    clientOrProject: 'Yugogoo Platform',
    tools: ['Affinity'],
    imageUrl: '/design/design-09.jpg',
    tags: ['logo', 'mark', 'branding', 'yugogoo'],
    description: 'Minimalist monochrome location-pin icon mark for Yugogoo on light surface.'
  },
  {
    id: 'design-yugogoo-mark-dark',
    title: 'Yugogoo — Location Pin Mark (Dark)',
    category: 'branding',
    clientOrProject: 'Yugogoo Platform',
    tools: ['Affinity'],
    imageUrl: '/design/design-10.jpg',
    tags: ['logo', 'mark', 'branding', 'yugogoo'],
    description: 'Inverted high-contrast location-pin icon mark for dark UI surfaces.'
  },
  {
    id: 'design-yugogoo-wordmark',
    title: 'Yugogoo — Primary Wordmark Logo',
    category: 'branding',
    clientOrProject: 'Yugogoo Platform',
    tools: ['Affinity'],
    imageUrl: '/design/design-11.jpg',
    tags: ['logo', 'wordmark', 'branding', 'yugogoo'],
    description: 'Custom geometric infinity-loop wordmark paired with the Yugogoo pin symbol.'
  },
  {
    id: 'design-junipay-logo',
    title: 'Junipay — FinTech Brand Wordmark',
    category: 'branding',
    clientOrProject: 'Junipay',
    tools: ['Affinity', 'Figma'],
    imageUrl: '/design/design-13.jpg',
    tags: ['logo', 'wordmark', 'branding', 'fintech'],
    description: 'Clean dual-tone FinTech logotype designed for Junipay.'
  },
  {
    id: 'design-save-icon',
    title: 'Save — App Icon Mark',
    category: 'branding',
    clientOrProject: 'Save App',
    tools: ['Affinity', 'Figma'],
    imageUrl: '/design/design-27.jpg',
    tags: ['logo', 'app-icon', 'branding', 'fintech'],
    description: 'Minimalist emerald-green squircle app icon mark for Save.'
  },
  {
    id: 'design-save-wordmark',
    title: 'Save — Brand Wordmark Logo',
    category: 'branding',
    clientOrProject: 'Save App',
    tools: ['Affinity', 'Figma'],
    imageUrl: '/design/design-28.jpg',
    tags: ['logo', 'wordmark', 'branding', 'fintech'],
    description: 'Full horizontal brand lockup combining the Save squircle mark and bold wordmark.'
  },
  {
    id: 'design-proof2pay-slide-1',
    title: 'Proof2Pay — Social Story Slide 1',
    category: 'social',
    clientOrProject: 'Proof2Pay',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-02.jpg',
    tags: ['social', 'carousel', 'storytelling', 'proof2pay'],
    description: 'Illustrated social carousel opener addressing the entry-level experience barrier.'
  },
  {
    id: 'design-proof2pay-slide-2',
    title: 'Proof2Pay — Social Story Slide 2',
    category: 'social',
    clientOrProject: 'Proof2Pay',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-03.jpg',
    tags: ['social', 'carousel', 'storytelling', 'proof2pay'],
    description: 'Carousel middle frame highlighting online earning and verified CV growth.'
  },
  {
    id: 'design-proof2pay-slide-3',
    title: 'Proof2Pay — Social Story Slide 3',
    category: 'social',
    clientOrProject: 'Proof2Pay',
    tools: ['Canva', 'Affinity'],
    imageUrl: '/design/design-04.jpg',
    tags: ['social', 'carousel', 'cta', 'proof2pay'],
    description: 'Carousel closing call-to-action card driving traffic to proof2pay.vercel.app.'
  },
  {
    id: 'design-ar-calabash',
    title: 'Calabash Color Festival 2025 — AR Frame',
    category: 'ar-frames',
    clientOrProject: 'Calabash Color Festival',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-14.jpg',
    tags: ['ar', 'frame', 'festival', 'snapchat'],
    description: 'Vibrant 3D festival AR overlay frame created for Calabash Color Festival 2025.'
  },
  {
    id: 'design-ar-revival',
    title: 'Revival (Kweku Smoke) — AR Frame',
    category: 'ar-frames',
    clientOrProject: 'Kweku Smoke Concert',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-15.jpg',
    tags: ['ar', 'frame', 'concert', 'snapchat'],
    description: 'Custom chrome typography AR concert frame for Revival 2025.'
  },
  {
    id: 'design-ar-zaama',
    title: 'Black Sherif Zaama Disco — AR Frame',
    category: 'ar-frames',
    clientOrProject: 'Zaama Disco Concert',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-16.jpg',
    tags: ['ar', 'frame', 'concert', 'snapchat'],
    description: 'Fiery concert AR overlay designed for Zaama Disco 2025.'
  },
  {
    id: 'design-ar-hajia-zaliya',
    title: 'Hajia Zaliya Musah — Evandy JCR AR Frame',
    category: 'ar-frames',
    clientOrProject: 'Evandy JCR Hopeful ’26',
    tools: ['Lens Studio', 'Canva'],
    imageUrl: '/design/design-17.jpg',
    tags: ['ar', 'frame', 'campaign', 'snapchat'],
    description: 'Interactive Snapchat campaign frame for Evandy JCR President candidate.'
  },
  {
    id: 'design-ar-play-zone',
    title: 'Play Zone (UMaT Geomatic) — AR Frame',
    category: 'ar-frames',
    clientOrProject: 'UMaT GESA',
    tools: ['Lens Studio', 'Canva'],
    imageUrl: '/design/design-18.jpg',
    tags: ['ar', 'frame', 'event', 'umat'],
    description: 'Event AR lens frame built for UMaT Geomatic Engineering Students Association.'
  },
  {
    id: 'design-ar-hangout-rave',
    title: 'Hangout Rave Summer Edition — AR Frame',
    category: 'ar-frames',
    clientOrProject: 'J Billionz',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-19.jpg',
    tags: ['ar', 'frame', 'party', 'snapchat'],
    description: 'Summer nightlife AR overlay frame featuring disco ball graphics and event details.'
  },
  {
    id: 'design-ar-kenneth-nugs',
    title: 'Adu Yeboah Kenneth — Local NUGS AR Frame',
    category: 'ar-frames',
    clientOrProject: 'LNUGS-UMaT Essikado',
    tools: ['Lens Studio', 'Canva'],
    imageUrl: '/design/design-20.jpg',
    tags: ['ar', 'frame', 'campaign', 'nugs'],
    description: 'Campus election AR lens overlay for Local NUGS President candidate.'
  },
  {
    id: 'design-ar-ubuntu-src',
    title: 'Ubuntu SRC Week ’26 (UMaT) — AR Frame',
    category: 'ar-frames',
    clientOrProject: 'SRC-UMaT',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-21.jpg',
    tags: ['ar', 'frame', 'festival', 'umat'],
    description: 'Official SRC Week ’26 Ubuntu themed AR lens overlay for UMaT.'
  },
  {
    id: 'design-ar-kanita-tein',
    title: 'Kanita Asaana #3 — TEIN President AR Frame',
    category: 'ar-frames',
    clientOrProject: 'TEIN UMaT',
    tools: ['Lens Studio', 'Canva'],
    imageUrl: '/design/design-22.jpg',
    tags: ['ar', 'frame', 'campaign', 'snapchat'],
    description: 'Campaign #3 Snapchat AR lens overlay for TEIN President.'
  },
  {
    id: 'design-ar-medad-src',
    title: 'Medad Kwame Aidoo #4 — UMaT SRC AR Frame',
    category: 'ar-frames',
    clientOrProject: 'SRC UMaT ’26',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-23.jpg',
    tags: ['ar', 'frame', 'campaign', 'src'],
    description: 'SRC President & Vice President #4 Snapchat AR lens frame.'
  },
  {
    id: 'design-ar-fa-forever',
    title: 'Fatawu & Asiya 2026 — Wedding AR Frame',
    category: 'ar-frames',
    clientOrProject: 'FA Forever 2026',
    tools: ['Lens Studio', 'Affinity'],
    imageUrl: '/design/design-24.jpg',
    tags: ['ar', 'frame', 'wedding', 'snapchat'],
    description: 'Custom wedding celebration AR photo frame with 3D hearts and calligraphy.'
  }
];


export const AR_LENSES: ARLens[] = [
  {
    id: 'lens-prince-4-src',
    name: 'PRINCE 4 SRC',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: '2045837fbd664d02a436160ffec77fb7',
    description: 'Custom campus election campaign interactive lens with face-tracking badge overlays and dynamic particle effects.',
    features: ['Campus Campaign Branding', 'Head & Face Anchor Tracking', 'Dynamic Color Flare Emitter', 'Interactive Tap Mode'],
    stats: {
      views: '45.8K+',
      shares: '6.4K+',
      plays: '18.2K+'
    },
    accentColor: '#FFF35C',
    interactiveType: 'cyberpunk',
    previewGifOrImg: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=2045837fbd664d02a436160ffec77fb7&metadata=01'
  },
  {
    id: 'lens-medad-4-umat',
    name: 'MEDAD 4 UMAT SRC',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: '78e7a717e2064e0ebea77f007a8b8431',
    description: 'University campus leadership campaign lens with golden hour LUT color grading and celebratory lighting.',
    features: ['UMaT Leadership Graphics', 'Portrait Segmentation', 'Subtle Skin Smoothing & LUT', 'Tap Animation Trigger'],
    stats: {
      views: '52.1K+',
      shares: '8.3K+',
      plays: '21.5K+'
    },
    accentColor: '#C9B8FF',
    interactiveType: 'aura',
    previewGifOrImg: '/design/design-23.jpg',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=78e7a717e2064e0ebea77f007a8b8431&metadata=01'
  },
  {
    id: 'lens-christian-nugs',
    name: 'CHRISTIAN FOR NUGS',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: 'db5abd7c2e904146a347d83f5e79aeae',
    description: 'National union student leadership campaign interactive filter with animated 3D emblems and banner tracking.',
    features: ['NUGS Student Federation Branding', 'Audio-reactive Pulse', 'Custom Typographic Header', '3D Badge Rotation'],
    stats: {
      views: '38.6K+',
      shares: '5.7K+',
      plays: '16.9K+'
    },
    accentColor: '#FFB7D5',
    interactiveType: 'sunglasses',
    previewGifOrImg: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=db5abd7c2e904146a347d83f5e79aeae&metadata=01'
  },
  {
    id: 'lens-kanita-tein',
    name: 'KANITA 4 TEIN PREZ',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: '7f20fcf0b65d450c90ffcf37971dcf32',
    description: 'Dynamic TEIN presidential campaign AR lens featuring interactive banner overlays and celebration particles.',
    features: ['Presidential Campaign Frame', 'Soft Lighting Shader', 'Real-time Landmark Sync', 'Gesture-Activated Visual Particles'],
    stats: {
      views: '64.2K+',
      shares: '9.8K+',
      plays: '27.4K+'
    },
    accentColor: '#B9F5D0',
    interactiveType: 'particles',
    previewGifOrImg: '/design/design-22.jpg',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=7f20fcf0b65d450c90ffcf37971dcf32&metadata=01'
  },
  {
    id: 'lens-ubuntu-src',
    name: 'UBUNTU SRC \'26',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: 'a72a7449c1df4471b1a930cf4b20ccb5',
    description: 'Empowerment and unity theme university student council interactive lens with African geometric accents.',
    features: ['Ubuntu Identity Layout', '3D Asset Rendering', 'Face Tracking Reticles', 'Tap Sound Triggers'],
    stats: {
      views: '29.4K+',
      shares: '4.2K+',
      plays: '11.8K+'
    },
    accentColor: '#FFF35C',
    interactiveType: 'cyberpunk',
    previewGifOrImg: '/design/design-21.jpg',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=a72a7449c1df4471b1a930cf4b20ccb5&metadata=01'
  },
  {
    id: 'lens-kenneth-lnugs',
    name: 'KENNETH 4 LNUGS',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: '3189663e609c4597a7bfba13886c22ef',
    description: 'Local student governance campaign lens with bold typography badges and portrait lighting enhancement.',
    features: ['LNUGS Official Badge', 'Facial Smoothing & Warm LUT', 'Mobile Optimized FPS', 'Tap to Toggle Taglines'],
    stats: {
      views: '33.1K+',
      shares: '4.9K+',
      plays: '13.2K+'
    },
    accentColor: '#C9B8FF',
    interactiveType: 'aura',
    previewGifOrImg: '/design/design-20.jpg',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=3189663e609c4597a7bfba13886c22ef&metadata=01'
  },
  {
    id: 'lens-kelvin-src',
    name: 'KELVIN 4 SRC PREZ',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    uuid: '4e34baff42974e21ad5a79d5ef5ac533',
    description: 'High-energy SRC presidential campaign lens with animated election banners and confetti bursts.',
    features: ['Dynamic Presidential Ribbons', 'Confetti Particle Burst', 'Face Tracking Alignment', 'Vibrant Color Grading'],
    stats: {
      views: '47.5K+',
      shares: '7.1K+',
      plays: '19.8K+'
    },
    accentColor: '#FFB7D5',
    interactiveType: 'particles',
    previewGifOrImg: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://www.snapchat.com/unlock/?type=SNAPCODE&uuid=4e34baff42974e21ad5a79d5ef5ac533&metadata=01'
  },
  {
    id: 'lens-hangout-rave',
    name: 'HANGOUT RAVE',
    type: 'Interactive Experience',
    builtWith: 'Lens Studio',
    description: 'Nightlife and concert party filter with audio-reactive neon strobes, chromatic displacement, and club lighting.',
    features: ['Audio Spectrum Visualizer', 'Chromatic RGB Split', 'Strobe & Neon Shaders', 'Bass-Reactive Glow'],
    stats: {
      views: '58.9K+',
      shares: '9.4K+',
      plays: '26.3K+'
    },
    accentColor: '#B9F5D0',
    interactiveType: 'cyberpunk',
    previewGifOrImg: '/design/design-19.jpg',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-atta-spetssa',
    name: 'ATTA 4 SPetSSA',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    description: 'Departmental student association election filter with petroleum engineering themed technical overlays.',
    features: ['Petroleum Engineering Graphics', 'Custom Lens Shaders', 'Head Gyro Tracking', 'Campaign Slogan Overlays'],
    stats: {
      views: '26.7K+',
      shares: '3.8K+',
      plays: '10.5K+'
    },
    accentColor: '#FFF35C',
    interactiveType: 'aura',
    previewGifOrImg: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-genz-affair',
    name: 'GENZ AFFAIR',
    type: 'Face Effect',
    builtWith: 'Lens Studio',
    description: 'Youth festival & social event aesthetic filter with Y2K chromatic aura, holographic chromatic particles, and soft skin tone grading.',
    features: ['Y2K Grain & Chromatic Bloom', 'Floating Micro-glitter Emitter', 'Portrait Depth Lighting', 'Tap to switch 4 vibes'],
    stats: {
      views: '71.4K+',
      shares: '12.6K+',
      plays: '31.2K+'
    },
    accentColor: '#FFB7D5',
    interactiveType: 'aura',
    previewGifOrImg: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-hajia-evandy',
    name: 'HAJIA 4 EVANDY',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    description: 'Hall of residence executive campaign filter with elegant gold trim, custom typography, and ambient warm flare.',
    features: ['Hall Council Branding', 'Gold Foil Texture Shaders', 'Face Alignment Landmarks', 'Tap to Reveal Manifestos'],
    stats: {
      views: '39.8K+',
      shares: '6.1K+',
      plays: '15.7K+'
    },
    accentColor: '#C9B8FF',
    interactiveType: 'particles',
    previewGifOrImg: '/design/design-17.jpg',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-edem-x',
    name: 'EDEM X',
    type: 'Interactive Experience',
    builtWith: 'Lens Studio',
    description: 'Exclusive personality & brand campaign experience with cybernetic edge-detection outlines and custom music sync.',
    features: ['Edge Detection Shader', 'Signature Logo Mesh', 'Interactive Beat Pulsing', 'Custom 3D Typography'],
    stats: {
      views: '44.2K+',
      shares: '7.3K+',
      plays: '17.6K+'
    },
    accentColor: '#B9F5D0',
    interactiveType: 'cyberpunk',
    previewGifOrImg: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-adges-swingi',
    name: 'ADGES SWINGI MAME',
    type: 'Interactive Experience',
    builtWith: 'Lens Studio',
    description: 'Cultural dance & music celebration filter with dynamic rhythm particles and festive color bursts.',
    features: ['Cultural Asset Elements', 'Head Movement Tracking', 'Rhythmic Particle Emitters', 'Vibrant Festive Grade'],
    stats: {
      views: '36.5K+',
      shares: '5.4K+',
      plays: '14.1K+'
    },
    accentColor: '#FFF35C',
    interactiveType: 'particles',
    previewGifOrImg: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-glowfest',
    name: 'GLOWFEST',
    type: 'Segmented Filter',
    builtWith: 'Lens Studio',
    description: 'Festival glow filter featuring UV blacklight simulation, neon face paint shaders, and floating bioluminescent embers.',
    features: ['UV Blacklight Shader Effect', 'Neon Face Paint Mapping', 'Bioluminescent Particle Swarm', 'Audio-reactive Glow Intensity'],
    stats: {
      views: '88.3K+',
      shares: '15.9K+',
      plays: '39.4K+'
    },
    accentColor: '#FFB7D5',
    interactiveType: 'cyberpunk',
    previewGifOrImg: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-motion-boys',
    name: 'MOTION BOYS',
    type: 'Face Effect',
    builtWith: 'Lens Studio',
    description: 'Urban streetwear & music crew lens with metallic holographic eyewear, speed trail particle lines, and bass bounce.',
    features: ['3D Metallic Sunglasses', 'Speed Streak Particle Trails', 'Screen Shake on Bass Drop', 'Custom Brand Emblem Stamp'],
    stats: {
      views: '61.7K+',
      shares: '10.2K+',
      plays: '24.8K+'
    },
    accentColor: '#C9B8FF',
    interactiveType: 'sunglasses',
    previewGifOrImg: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-zaamadisco-25',
    name: 'ZAAMADISCO 25',
    type: 'Interactive Experience',
    builtWith: 'Lens Studio',
    description: 'Concert tour & music festival interactive filter with disco mirror ball reflections and multi-colored laser beams.',
    features: ['3D Mirror Ball Reflection Mesh', 'Laser Beam Volumetric Lighting', 'Head Gyro Tracking', 'Tap to switch Color Schemes'],
    stats: {
      views: '93.5K+',
      shares: '16.7K+',
      plays: '42.0K+'
    },
    accentColor: '#B9F5D0',
    interactiveType: 'particles',
    previewGifOrImg: '/design/design-16.jpg',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  },
  {
    id: 'lens-revival-2025',
    name: 'REVIVAL 2025',
    type: 'Brand Experience',
    builtWith: 'Lens Studio',
    description: 'Annual flagship summit & conference experience with glowing light aura, conference typography, and inspirational particle float.',
    features: ['Event Visual Identity System', 'Warm Golden Light Leak Flare', 'Typographic 3D Banner', 'Tap to Display Event Themes'],
    stats: {
      views: '55.4K+',
      shares: '8.9K+',
      plays: '23.6K+'
    },
    accentColor: '#FFF35C',
    interactiveType: 'aura',
    previewGifOrImg: '/design/design-15.jpg',
    lensUrl: 'https://creator.snapchat.com/creator/zVAqoADqQn9UCriV-MlElg'
  }
];

export const SKILL_NODES: SkillNode[] = [
  { id: 'python', name: 'Python', category: 'code', level: 95, description: 'FastAPI, asynchronous backend architectures, ML data pipelines, OpenCV, automation scripts.', connectedProjects: ['medvision', 'ugogo'] },
  { id: 'typescript_js', name: 'TypeScript & JavaScript', category: 'code', level: 93, description: 'Strict typing, modern ESNext, React/Vite web apps, REST APIs, asynchronous client architectures.', connectedProjects: ['medvision', 'ugogo', 'yugogoo', 'grandiose-glam'] },
  { id: 'react_vite', name: 'React & Vite', category: 'code', level: 94, description: 'Component lifecycles, custom hooks, Motion animations, Tailwind CSS, high-performance SPAs.', connectedProjects: ['medvision', 'ugogo', 'yugogoo', 'grandiose-glam'] },
  { id: 'fastapi', name: 'FastAPI', category: 'code', level: 92, description: 'High-throughput asynchronous microservices, Pydantic data schemas, RESTful API architecture.', connectedProjects: ['medvision', 'ugogo'] },
  { id: 'genai_prompt', name: 'GenAI & Prompt Engineering', category: 'ai', level: 96, description: 'ChatGPT, Claude, Google Gemini, GitHub Copilot, Lovable, system prompt structuring, rapid prototyping.', connectedProjects: ['medvision', 'ugogo'] },
  { id: 'tensorflow_ml', name: 'TensorFlow & ML', category: 'ai', level: 88, description: 'MobileNetV2, CNN architectures, transfer learning, image classification, OpenCV, evaluation benchmarks.', connectedProjects: ['medvision'] },
  { id: 'canva_advanced', name: 'Canva (Advanced)', category: 'design', level: 99, description: 'Elite visual communication, promotional event flyers, high-CTR YouTube thumbnails, digital branding, corporate decks, marketing campaigns.', connectedProjects: ['grandiose-glam', 'yugogoo'] },
  { id: 'affinity_figma', name: 'Affinity & Figma', category: 'design', level: 93, description: 'Proficient vector & raster graphic design in Affinity, UI/UX wireframing, design tokens, photo editing, compositing, and color theory.', connectedProjects: ['wonkyendi', 'grandiose-glam', 'yugogoo'] },
  { id: 'lensstudio_ar', name: 'Snapchat Lens Studio', category: 'ar', level: 94, description: '3D face & world tracking, segmentation shaders, visual scripting, spatial AR filters, particle VFX.', connectedProjects: ['lens-cyber-hud', 'lens-aura-bloom', 'lens-retro-shades', 'lens-ghana-portal'] },
  { id: 'databases_sql', name: 'PostgreSQL, MySQL & SQL', category: 'code', level: 86, description: 'Relational database schemas, ACID transactions, data querying, indexing, ORMs.', connectedProjects: ['ugogo', 'medvision'] },
  { id: 'aws_cloud', name: 'AWS Cloud & Infrastructure', category: 'code', level: 82, description: 'EC2, S3, RDS, CloudFront, XAMPP, deployment pipelines, virtualized environments.', connectedProjects: ['ugogo', 'medvision'] },
  { id: 'desktop_languages', name: 'Java, C++, C# & PHP', category: 'code', level: 86, description: 'Strict OOP principles, Data Structures & Algorithms, Queue ADTs, Search & Sort algorithms.', connectedProjects: ['student-records', 'music-player-app'] },
  { id: 'tooling_dev', name: 'Git, GitHub, VS Code & WSL', category: 'code', level: 92, description: 'Version control, collaborative workflows, Linux/WSL environments, NetBeans, VirtualBox.', connectedProjects: ['medvision', 'ugogo', 'yugogoo'] }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-build',
    title: 'BUILD',
    tagline: 'Web Apps, APIs & Scalable Software',
    description: 'Transforming technical requirements into lightning-fast, production-ready web platforms and intelligent APIs.',
    deliverables: ['Custom React & TypeScript web applications', 'FastAPI backend microservices & REST APIs', 'PostgreSQL / MySQL relational database design', 'AWS cloud deployment & infrastructure setup'],
    accentColor: '#FFF35C',
    iconName: 'Code2'
  },
  {
    id: 'srv-design',
    title: 'DESIGN',
    tagline: 'Thumbnails, Branding & High-Impact Visuals',
    description: 'Crafting visuals that stop the scroll and establish undeniable authority across digital channels.',
    deliverables: ['High-CTR YouTube thumbnail design', 'Complete brand identity & marketing assets', 'Advanced Canva & Affinity compositions', 'UI/UX component systems & wireframes in Figma'],
    accentColor: '#FFB7D5',
    iconName: 'Palette'
  },
  {
    id: 'srv-ai',
    title: 'AI & PROMPT ENGINEERING',
    tagline: 'Generative AI & Machine Learning Systems',
    description: 'Deploying deep learning computer vision models and architecting AI-assisted rapid prototyping workflows.',
    deliverables: ['Computer vision model training & MobileNetV2 transfer learning', 'Advanced LLM prompt engineering & automated workflows', 'Inference APIs with sub-second response times', 'AI diagnostic & clinical support interfaces'],
    accentColor: '#B9F5D0',
    iconName: 'Brain'
  },
  {
    id: 'srv-ar',
    title: 'AR CREATION',
    tagline: 'Snapchat Lenses & Interactive Spatial Filters',
    description: 'Crafting immersive augmented reality experiences for creators, brands, and cultural events.',
    deliverables: ['Snapchat Lens Studio development', 'Custom face effects, segmentation & 3D tracking shaders', 'Event & festival branded spatial filters', 'Snapcode deployment & analytics optimization'],
    accentColor: '#C9B8FF',
    iconName: 'Glasses'
  }
];

export const RECRUITER_DATA = {
  name: 'ABDUL QABID SIAKA',
  title: 'Software Engineer @ Juni Ghana Limited | Computer Science & Engineering Graduate | Full-Stack Developer | Graphic Designer | AR Creator',
  location: 'Accra, Ghana',
  phone: '020 613 6004',
  whatsappNumber: '+233 25 703 0060',
  portfolioUrl: 'https://aqsmyportfolio.vercel.app',
  email: 'siakaabdulqabid@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdulqabidsiaka/',
  github: 'https://github.com/alqabid',
  summary: `Computer Science & Engineering graduate and Software Developer currently undertaking National Service at Juni Ghana Limited, with practical exposure to software development in a FinTech environment.

Experienced in web application development, frontend engineering, API integration, UI/UX design, graphic design, artificial intelligence and digital product development. Proficient in modern development technologies including React, JavaScript, TypeScript, Vite, HTML, CSS, Python and FastAPI, with additional programming experience in Java, C++, C#, PHP and SQL.

Combines software engineering knowledge with strong creative capabilities in web design, graphic design and digital content creation. An advanced Canva designer with experience creating professional marketing materials, promotional graphics, social media content and visual brand assets. Also proficient in Affinity, Figma and Snapchat Lens Studio for graphic design, interface design and augmented-reality content creation.

Entrepreneurial and product-oriented, with experience co-founding digital products, developing software projects and applying AI tools and prompt engineering to accelerate development, research, prototyping and problem-solving.

Interested in building scalable digital products and using technology, creativity and innovation to solve practical business and societal challenges.`,
  skills: {
    programming: ['React', 'JavaScript', 'TypeScript', 'Python', 'FastAPI', 'Java', 'C++', 'C#', 'PHP', 'SQL', 'PostgreSQL', 'MySQL'],
    genai: ['ChatGPT', 'Claude', 'Google Gemini', 'GitHub Copilot', 'Lovable', 'Prompt Engineering', 'AI-Assisted Rapid Prototyping'],
    frontend: ['React', 'JavaScript', 'TypeScript', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
    design_uiux: ['Advanced Canva Design', 'Affinity', 'Figma', 'Snapchat Lens Studio', 'Digital Branding', 'Web Design', 'UI/UX Design'],
    backend_cloud: ['FastAPI', 'REST APIs', 'Backend Integration', 'API Testing & Documentation', 'PostgreSQL', 'AWS (EC2, S3, RDS)', 'FinTech Systems'],
    ar_creative: ['Snapchat Lens Studio', 'AR Lens Creation', 'Augmented Reality Filters', 'Cinema 4D (3D Typography)'],
    ai_ml: ['TensorFlow', 'OpenCV', 'Transfer Learning (MobileNetV2)', 'Image Classification', 'Deep Learning'],
    tooling: ['Git', 'GitHub', 'VS Code', 'API Testing Tools', 'NetBeans', 'VirtualBox', 'WSL']
  },
  softwareProjects: [
    {
      title: 'PROOF2PAY – WORK-TO-VERIFIED-EXPERIENCE PLATFORM',
      role: 'Founder & Full-Stack Engineer (Startup)',
      subtitle: 'Startup Platform Converting Online Work into Income & Verified CV Proof',
      liveUrl: 'https://proof2pay.vercel.app/',
      githubUrl: 'https://github.com/alqabid/Proof2Pay',
      highlights: [
        'Founded and actively building Proof2Pay to bridge the entry-level experience barrier by turning completed online tasks into verified proof of work.',
        'Architected responsive React + TypeScript product workflows for task completion, deliverable verification, and real-income payouts.',
        'Designed high-trust editorial UI/UX and promotional campaign collateral to drive early talent and employer adoption.'
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Product Design', 'Vercel']
    },
    {
      title: 'QAB STUDIO – AI YOUTUBE PRODUCTION & AUTOMATION PLATFORM',
      role: 'Creator & Full-Stack AI Engineer (Active Development)',
      subtitle: 'Unified AI Dashboard for Clipping, News, Documentaries, 2D Cartoons & YouTube Publishing',
      liveUrl: 'https://qab-studio-sage.vercel.app/',
      githubUrl: 'https://github.com/alqabid',
      highlights: [
        'Built an end-to-end AI content production platform uniting Smart Video & Movie Clipping, Automated News, AI Documentary Studio, and 2D Cartoon Studio.',
        'Engineered media & AI pipelines using Remotion, FFmpeg, yt-dlp, Deno, Whisper/Groq, Gemini, and YouTube Data API v3.',
        'Implemented an experimental self-healing GitHub Actions backend that analyses production errors, attempts fixes, and runs recovery tests.'
      ],
      technologies: ['React', 'Vercel', 'GitHub Actions', 'Remotion', 'FFmpeg', 'yt-dlp', 'Deno', 'Whisper/Groq', 'Gemini', 'YouTube Data API v3']
    },
    {
      title: 'MEDVISION – AI-POWERED MEDICAL IMAGE DIAGNOSIS',
      role: 'Final-Year Project | Team Project',
      subtitle: 'Web-Based AI-Assisted Chest X-Ray & Chest CT Imaging Platform',
      liveUrl: 'https://medvision1.vercel.app/',
      githubUrl: 'https://github.com/alqabid/Medvision-web',
      highlights: [
        'Implemented AI-assisted Chest X-ray classification for bacterial pneumonia, viral pneumonia, and normal cases.',
        'Expanded the platform to support Chest CT analysis, covering Adenocarcinoma, Squamous Cell Carcinoma, Large Cell Carcinoma, and healthy lung tissue.',
        'Integrated Grad-CAM visualisation to highlight image regions influencing AI predictions.',
        'Developed interactive imaging workflows, patient records, and downloadable clinical reports.',
        'Contributed to the design and development of the frontend and backend architecture.'
      ],
      technologies: ['Python', 'TensorFlow/Keras', 'MobileNetV2', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL']
    },
    {
      title: 'WONKYENDI',
      role: 'Product Concept, UI/UX & Application Developer',
      subtitle: 'Football Gaming Application (Personal Project | Ongoing Development)',
      liveUrl: 'https://wonkyendi.vercel.app',
      githubUrl: 'https://github.com/alqabid',
      highlights: [
        'Developing a football-themed gaming application focused on delivering an engaging digital football experience.',
        'Responsible for end-to-end product concept development, UI/UX design, and interactive application engineering.',
        'Emphasizing an intuitive, responsive, and engaging user experience across modern web browsers.'
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Interactive Web App', 'Vercel']
    },
    {
      title: 'UGOGO / YUGOGOO',
      role: 'Co-founder & Product Lead',
      subtitle: 'Location-Based Social Platform (In Production)',
      liveUrl: 'https://ugogo.vercel.app',
      githubUrl: 'https://github.com/alqabid/uGOGO2',
      highlights: [
        'Spearheaded product direction and lifecycle management for a digital platform designed to seamlessly connect users with local events and experiences.',
        'Architected and developed the front-end interface, deploying React, TypeScript, and Tailwind CSS to ensure a responsive, highly optimized user experience.',
        'Engineered backend infrastructure utilizing FastAPI and PostgreSQL to handle user data and location-based querying efficiently.',
        'Leveraged Generative AI and rapid prototyping workflows to accelerate feature planning, UI/UX design, and code generation.'
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'GenAI Workflows']
    },
    {
      title: 'GRANDIOSE GLAM',
      role: 'Frontend Developer & Visual Designer',
      subtitle: 'Luxury Beauty & Glamour Digital E-Commerce Storefront',
      liveUrl: 'https://grandioseglam.vercel.app/',
      githubUrl: 'https://github.com/alqabid',
      highlights: [
        'Engineered a responsive luxury beauty storefront with curated product discovery, smooth motion transitions, and mobile-first checkout UX.'
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Vercel']
    },
    {
      title: 'STUDENT RECORD MANAGEMENT',
      role: 'Software Developer',
      subtitle: 'Java Desktop Application (OOP Architecture)',
      highlights: [
        'Applied strict object-oriented programming (OOP) principles to construct a robust Java application ensuring secure storage, retrieval, and lifecycle management of student data.'
      ],
      technologies: ['Java', 'OOP', 'Data Structures', 'File I/O', 'NetBeans']
    },
    {
      title: 'MUSIC PLAYER APPLICATION',
      role: 'Software Developer',
      subtitle: 'C# | Data Structures & Algorithms',
      highlights: [
        'Engineered a C# playback system utilizing the Queue Abstract Data Type, integrating Linear Search and Bubble Sort algorithms for efficient media processing and querying.'
      ],
      technologies: ['C#', '.NET', 'Data Structures', 'Queue ADT', 'Linear Search', 'Bubble Sort']
    }
  ],
  creativeAiExperience: [
    {
      area: 'Prompt Engineering & AI-Assisted Workflows',
      highlights: [
        'Mastery in structuring complex prompts to command Large Language Models (LLMs) for high-fidelity code generation, system architecture design, and rapid prototyping.',
        'Optimize development cycles by integrating AI platforms to automate refactoring, technical documentation, and rigorous debugging.'
      ]
    },
    {
      area: 'Graphic Design, Digital Branding & UI/UX',
      highlights: [
        'Advanced Canva & Affinity Design: Executed 30+ visual branding assets, event flyers, logos, and high-CTR YouTube thumbnails; published editable Canva Creator Templates (canva.link/albpow53rbk2wdp).',
        'Web Design: Bridge the gap between engineering and design, architecting intuitive, accessible, and responsive user interfaces utilizing Figma and modern CSS frameworks.',
        'AR Content Creation: Published 17+ interactive augmented-reality lenses and spatial filters in Snapchat Lens Studio, accumulating 850,000+ views worldwide.'
      ]
    }
  ],
  entrepreneurialAndCorporate: [
    {
      period: 'October 2026 – Present',
      role: 'National Service Personnel | Software Engineer',
      company: 'JUNI GHANA LIMITED',
      location: 'Accra, Ghana',
      highlights: [
        "Contribute to software development activities within the company's IT and software development environment.",
        "Participate in the development of web applications using modern frontend technologies.",
        "Work with React, JavaScript and TypeScript to develop and improve web application interfaces.",
        "Assist with backend integration, REST API consumption and communication between frontend applications and backend services.",
        "Work with API documentation and testing tools to understand, test and integrate application endpoints.",
        "Apply problem-solving and debugging techniques to identify and address software development issues.",
        "Collaborate with technical team members on application development, testing and implementation.",
        "Explore full-stack development concepts through practical exposure to frontend and backend systems."
      ]
    },
    {
      period: '2022 — Present',
      role: 'Technology Entrepreneur & Digital Marketing Strategist (Founder & CEO)',
      company: 'DREAM CHASERS LAPTOPS (DC LAPTOPS)',
      location: 'Takoradi, Ghana',
      highlights: [
        'Provide expert technical consultation, analyzing client performance requirements to recommend optimal computer hardware specifications.',
        'Execute end-to-end digital marketing strategies, leveraging graphic design expertise to create compelling promotional assets that drive customer acquisition and retention.'
      ]
    },
    {
      period: 'Corporate Internship',
      role: 'Intern',
      company: 'TOYOTA GHANA',
      location: 'Ghana',
      highlights: [
        'Integrated into a structured corporate environment, executing technical deliverables while mastering cross-functional communication and professional problem-solving protocols.'
      ]
    }
  ],
  leadership: [
    {
      period: '1st SRC Administration (2024 — 2025)',
      role: 'Public Relations Officer & Editorial Board Chairman',
      institution: 'UNIVERSITY OF MINES AND TECHNOLOGY — SRID',
      location: 'School of Railways and Infrastructure Development',
      highlights: [
        'Directed comprehensive public relations strategies, commanding all digital communications and promotional materials to maximize student engagement.',
        'Led editorial oversight, managing a team to publish high-quality, student-focused content and aligning institutional messaging with the student body.'
      ]
    }
  ],
  education: [
    {
      degree: 'Bachelor of Science (BSc.) in Computer Science & Engineering (Graduate)',
      institution: 'UNIVERSITY OF MINES AND TECHNOLOGY (UMaT) — GHANA',
      school: 'School of Railways and Infrastructure Development (SRID)',
      location: 'Takoradi / Essikado, Ghana',
      period: 'Class of 2026',
      coursework: [
        'Software Engineering',
        'Data Structures & Algorithms',
        'Database Systems',
        'Computer Networks',
        'Compiler Design',
        'Control Systems',
        'Operations Research',
        'Web Programming',
        'Logic of Computer',
        'Operating Systems',
        'Machine Learning',
        'Basic Electronics',
        'Applied Electricity',
        'Engineering Drawing',
        'Communication Skills'
      ],
      highlights: [
        'Final Year Capstone Project: MedVision AI Clinical Diagnostic Support System using MobileNetV2',
        'Active leadership serving as PRO and Editorial Board Chairman for SRID SRC'
      ]
    }
  ],
  expertiseOverview: [
    'Full-Stack Development',
    'Graphic Design',
    'Prompt Engineering',
    'Generative AI',
    'Machine Learning',
    'UI/UX Architecture',
    'AR Lens Creation',
    'Product Lifecycle',
    'Digital Branding',
    'Executive Leadership'
  ]
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'October 2026 – Present',
    role: 'National Service Personnel | Software Engineer',
    company: 'JUNI GHANA LIMITED',
    location: 'Accra, Ghana',
    category: 'software',
    highlights: [
      "Contribute to software development activities within the company's IT and software development environment.",
      "Participate in the development of web applications using modern frontend technologies.",
      "Work with React, JavaScript and TypeScript to develop and improve web application interfaces.",
      "Assist with backend integration, REST API consumption and communication between frontend applications and backend services.",
      "Work with API documentation and testing tools to understand, test and integrate application endpoints.",
      "Apply problem-solving and debugging techniques to identify and address software development issues.",
      "Collaborate with technical team members on application development, testing and implementation.",
      "Explore full-stack development concepts through practical exposure to frontend and backend systems."
    ],
    technologies: ['React', 'JavaScript', 'TypeScript', 'REST APIs', 'Frontend Engineering', 'Backend Integration', 'API Testing', 'FinTech']
  },
  {
    period: '2025 — Present',
    role: 'Founder & Full-Stack Engineer',
    company: 'PROOF2PAY (STARTUP)',
    location: 'Accra, Ghana',
    category: 'software',
    highlights: [
      'Founded and engineering Proof2Pay (proof2pay.vercel.app), a startup turning verified online tasks into real income and employer-ready CV experience.',
      'Designed and built the responsive React + TypeScript application, deliverable verification flows, and launch marketing collateral.'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Product Design', 'Vercel']
  },
  {
    period: '2024 — Present',
    role: 'Co-founder & Product Lead',
    company: 'UGOGO / YUGOGOO',
    location: 'Takoradi, Ghana',
    category: 'software',
    highlights: [
      'Spearheaded product direction and lifecycle management for a digital platform designed to seamlessly connect users with local events and experiences.',
      'Architected and developed the front-end interface, deploying React, TypeScript, and Tailwind CSS to ensure a responsive, highly optimized user experience.',
      'Engineered backend infrastructure utilizing FastAPI and PostgreSQL to handle user data and location-based querying efficiently.',
      'Leveraged Generative AI and rapid prototyping workflows to accelerate feature planning, UI/UX design, and code generation.'
    ],
    technologies: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'GenAI Workflows', 'Vercel']
  },
  {
    period: '2024 — 2026',
    role: 'Final-Year Project | Team Project (Full-Stack & ML)',
    company: 'MEDVISION – AI-POWERED MEDICAL IMAGE DIAGNOSIS',
    location: 'University of Mines and Technology',
    category: 'software',
    highlights: [
      'Implemented AI-assisted Chest X-ray classification for bacterial pneumonia, viral pneumonia, and normal cases.',
      'Expanded the platform to support Chest CT analysis, covering Adenocarcinoma, Squamous Cell Carcinoma, Large Cell Carcinoma, and healthy lung tissue.',
      'Integrated Grad-CAM visualisation to highlight image regions influencing AI predictions.',
      'Developed interactive imaging workflows, patient records, and downloadable clinical reports.',
      'Contributed to the design and development of the frontend and backend architecture.'
    ],
    technologies: ['Python', 'TensorFlow/Keras', 'MobileNetV2', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL']
  },
  {
    period: '2022 — Present',
    role: 'Founder & CEO / Technology Entrepreneur & Digital Marketing Strategist',
    company: 'DREAM CHASERS LAPTOPS (DC LAPTOPS)',
    location: 'Takoradi, Ghana',
    category: 'entrepreneurship',
    highlights: [
      'Provide expert technical consultation, analyzing client performance requirements to recommend optimal computer hardware specifications.',
      'Execute end-to-end digital marketing strategies, leveraging graphic design expertise to create compelling promotional assets that drive customer acquisition and retention.'
    ],
    technologies: ['Hardware Consultation', 'Digital Marketing', 'Graphic Design', 'Brand Strategy', 'Customer Acquisition']
  },
  {
    period: '2024 — 2025',
    role: 'Public Relations Officer & Editorial Board Chairman',
    company: 'UMaT SRID — 1st SRC Administration',
    location: 'School of Railways and Infrastructure Development',
    category: 'leadership',
    highlights: [
      'Directed comprehensive public relations strategies, commanding all digital communications and promotional materials to maximize student engagement.',
      'Led editorial oversight, managing a team to publish high-quality, student-focused content and aligning institutional messaging with the student body.'
    ],
    technologies: ['Public Relations', 'Editorial Management', 'Institutional Communications', 'Digital Media', 'Team Leadership']
  },
  {
    period: 'Corporate Internship',
    role: 'Engineering & Technical Intern',
    company: 'TOYOTA GHANA',
    location: 'Ghana',
    category: 'academic',
    highlights: [
      'Integrated into a structured corporate environment, executing technical deliverables while mastering cross-functional communication and professional problem-solving protocols.'
    ],
    technologies: ['Corporate Engineering', 'Technical Deliverables', 'Cross-Functional Problem Solving']
  },
  {
    period: '2023 — Present',
    role: 'AR Creator & Visual Designer',
    company: 'Freelance / Creator Studio',
    location: 'Remote',
    category: 'design_ar',
    highlights: [
      'Authored 17+ viral augmented reality experiences in Snapchat Lens Studio (850,000+ total views) with custom 3D face tracking shaders and spatial VFX.',
      'Mastery in structuring complex prompts to command Large Language Models (LLMs) for high-fidelity code generation, system architecture design, and rapid prototyping.',
      'Created 30+ brand identities, logos, event flyers, and high-CTR YouTube thumbnails in Canva & Affinity, plus published Canva Creator Templates.'
    ],
    technologies: ['Lens Studio', 'Canva Advanced', 'Affinity', 'Figma', 'Prompt Engineering', 'GenAI']
  }
];
