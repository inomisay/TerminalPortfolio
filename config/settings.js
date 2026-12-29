'use strict';

const CONFIG = {
  name: 'Yasamin',
  handle: 'inomisay',
  title: 'Junior Backend Engineer',
  location: 'Izmir, Turkey',

  // figlet font for the name header in the about section
  // options: Big | Banner3 | Ogre | Puffy | Standard | Star Wars | Stop | Wideterm | Slant | Flower Power
  figletFont: 'Flower Power',

  bio: [
    'Junior Backend Engineer focused on REST APIs, real-time systems,',
    'and database-driven applications using Node.js, Java, and Python.',
    '',
    'Practical experience in machine learning and explainability',
    'for production-focused decision-support systems.',
    '',
    'Comfortable across backend services and AI-related components.',
  ],

  links: [
    { label: 'github', value: 'github.com/inomisay', url: 'https://github.com/inomisay' },
    { label: 'email', value: 'jmvshp@gmail.com', url: 'mailto:jmvshp@gmail.com' },
    { label: 'linkedin', value: 'in/yasamin-valishariatpanahi', url: 'https://linkedin.com/in/yasamin-valishariatpanahi' },
    { label: 'website', value: 'inomisay.pages.dev', url: 'https://inomisay.pages.dev/' },
    { label: 'orcid', value: '0009-0009-6408-8711', url: 'https://orcid.org/0009-0009-6408-8711' },
  ],

  work: [
    {
      name: 'Dokuz Eylul University (ML Intern)',
      duration: '07/2025 - 09/2025',
      year: '2025',
      tech: 'Python · XGBoost · SHAP · Streamlit',
      desc: 'Built NephroCareAI for early AKI/CKD detection with an end-to-end ML pipeline and explainable predictions.',
    },
    {
      name: 'TechMax Technology (Part-Time)',
      duration: '12/2024 - 01/2025',
      year: '2024',
      tech: 'Node.js · MSSQL · REST APIs · Socket.io',
      desc: 'Developed POS backend services, implemented real-time features, and improved inventory/API performance.',
    },
    {
      name: 'Dokuz Eylul University (Hardware Intern)',
      duration: '07/2024 - 07/2024',
      year: '2024',
      tech: 'Arduino · Sensors · Web Interface',
      desc: 'Developed an automated hydroponic system with sensor-driven backend for real-time monitoring and control.',
    },
    {
      name: 'OSF Academy (Full-Stack Intern)',
      duration: '03/2022 - 03/2022',
      year: '2022',
      tech: 'Node.js · Express · MongoDB · JWT · Stripe',
      desc: 'Delivered e-commerce backend features including authentication, payments, and production-grade error monitoring.',
    },
  ],

  projects: [
    {
      name: 'Domain Expansion',
      duration: '03/2026 - 12/2026',
      year: '2026',
      tech: 'MediaPipe Hands · JavaScript · Canvas · Cloudflare Pages',
      desc: 'Make a Jujutsu Kaisen hand sign at your webcam, hold it, and the domain opens on screen. Six domains and Megumi\'s nine shikigami, hand tracking right in the browser, and you can move around it with your hands alone. Started as a Python and OpenCV app. Unofficial fan project. Live: https://jjk-domain-expansion.pages.dev',
    },
    {
      name: 'The Late Times',
      duration: '12/2026',
      year: '2026',
      tech: 'Telegram Bot API · Cloudflare Workers · D1 · Workers AI',
      desc: 'A Telegram bot that turns a group chat into a funny newspaper. Friends send stories in private, nobody sees who sent what, and every evening it prints a broadsheet for the group, with a Sunday edition. Eleven languages. Live: https://t.me/LateTimesNewsBot',
    },
    {
      name: 'Kibo',
      duration: '12/2026',
      year: '2026',
      tech: 'Three.js · Web Audio API · Neon Postgres · Neon Auth · PWA',
      desc: 'A tiny 3D robot companion in the browser: moods, voice, a home island to decorate, outfits, daily gifts, live weather and six languages. Live: https://kibo-robot.pages.dev',
    },
    {
      name: 'Sip & Six',
      duration: '11/2026',
      year: '2026',
      tech: 'Next.js · Neon Postgres · Neon Auth',
      desc: 'Party game for adults on a 6x6 grid with two 3D dice: roll, find the square, do what it says. Accounts, saved boards, shared boards and friends.',
    },
    {
      name: 'Tsuzuku',
      duration: '11/2026',
      year: '2026',
      tech: 'Next.js 16 · Neon Postgres · Better Auth · PWA',
      desc: 'One tracker for anime, manga, manhwa, manhua and novels. Progress, scores, spoiler-safe notes per chapter, new-chapter feed, and it tells you which chapter to read after the anime ends.',
    },
    {
      name: 'Konstel',
      duration: '11/2026',
      year: '2026',
      tech: 'Next.js · Leaflet · Neon Postgres · Web Push',
      desc: 'Meetup planner for friends: suggest days, times and places, share a link, everyone votes, and it locks in the option that works for all with a countdown, map and calendar file.',
    },
    {
      name: 'Novamily',
      duration: '11/2026',
      year: '2026',
      tech: 'React · TypeScript · Supabase · Offline-first',
      desc: 'Family meal picker: everyone votes on breakfast, lunch or dinner from Persian and Turkish dishes, the winner goes into the weekly plan. Shared recipes, invite links per family member, offline sync, in Persian, Turkish and English.',
    },
    {
      name: 'Tidy Tide',
      duration: '11/2026',
      year: '2026',
      tech: 'Windows App · PowerShell · Open Source',
      desc: 'Renames Windows-style "photo (12).jpg" files to plain numbers like "12.jpg", with a live preview, undo, optional leading zeros, and a right-click Send to entry. Never overwrites a file.',
    },
    {
      name: 'Halora',
      duration: '10/2026 - 11/2026',
      year: '2026',
      tech: 'C# · .NET 8 · FFmpeg · ImageMagick',
      desc: 'Windows tray app for converting files without opening anything: drag a file, hold Shift, let go, and pick a format from a ring. Images, video, audio and PDF, all converted locally.',
    },
    {
      name: 'CampusAI',
      duration: '10/2026',
      year: '2026',
      tech: 'Next.js · Supabase · RAG · LLM',
      desc: 'Upgraded version of CampusMate: answers student questions about registration, rules, deadlines and campus services from university documents, citing the document and page, in many languages. Earlier version: CampusMate (09/2025), an LLM student assistant with Retrieval-Augmented Generation.',
    },
    {
      name: 'Ryomen Sukuna',
      duration: '10/2026',
      year: '2026',
      tech: 'GSAP · Interactive Fan Page',
      desc: 'Cinematic single-page Jujutsu Kaisen tribute with six animated scenes navigated by keyboard, mouse wheel, or swipe.',
    },
    {
      name: 'Fog Mirror',
      duration: '10/2026',
      year: '2026',
      tech: 'Canvas · MediaPipe · Web Audio',
      desc: 'Webcam mirror that fogs up when you breathe at it; pinch to draw on the fog and fist-swipe to wipe it, all running locally in the browser.',
    },
    {
      name: 'Pip',
      duration: '10/2026',
      year: '2026',
      tech: 'PyTorch · From-Scratch LLM · Virtual Pet',
      desc: 'A 17M-parameter language model trained from scratch on children\'s stories, raised in a browser nursery where you feed it, teach it facts, and it reasons from them, fully offline.',
    },
    {
      name: 'Sky Cat',
      duration: '10/2026',
      year: '2026',
      tech: 'Canvas Game · PWA',
      desc: 'Installable offline arcade game: hold to float a cat into the sky, let go to crash through rooftops, and chain combos to flatten whole towns.',
    },
    {
      name: 'Aptora',
      duration: '10/2026',
      year: '2026',
      tech: 'PropTech · Property & Residential Governance',
      desc: 'Full-stack property platform centralizing multi-tier portfolios, role-based operations, real-time maintenance ticketing, and automated cloud backups.',
    },
    {
      name: 'Miora',
      duration: '09/2026',
      year: '2026',
      tech: 'Digital Health · Medication Management',
      desc: 'Full-stack medication assistant for regimen scheduling, smart stock depletion tracking, and real-time caregiver synchronization.',
    },
    {
      name: 'Budget Buddy',
      duration: '05/2026',
      year: '2026',
      tech: 'Personal Finance App · Budgeting',
      desc: 'Completed personal finance planner for budgeting and expense tracking; maintained as features and data needs evolve.',
    },
    {
      name: 'Personal Portfolio Website',
      duration: '07/2023 - 06/2026',
      year: '2023',
      tech: 'Full-Stack Web App',
      desc: 'Completed personal portfolio website; maintained and refreshed as projects, publications, and profile details change.',
    },
    {
      name: 'Library Management System (LMS)',
      duration: '10/2023 - 01/2024',
      year: '2023',
      tech: 'Java · Desktop App',
      desc: 'Role-based desktop application for library operations.',
    },
    {
      name: 'SmartDWC',
      duration: '07/2024 - 08/2024',
      year: '2024',
      tech: 'AI · Hydroponics · Automation',
      desc: 'AI-enhanced automated deep-water culture hydroponic system.',
    },
    {
      name: 'APTility Pro',
      duration: '09/2024 - 05/2026',
      year: '2024',
      tech: 'Full-Stack · Utility Billing',
      desc: 'Completed apartment utility billing and management system; maintained as billing flows and apartment needs change.',
    },
    {
      name: 'NephroCareAI',
      duration: '02/2025 - 06/2026',
      year: '2025',
      tech: 'ML · Clinical Decision Support',
      desc: 'Completed AI-based kidney disease decision support system; maintained with model, interface, and research updates.',
    },
    {
      name: 'AlzheimerDx',
      duration: '09/2025 - 12/2025',
      year: '2025',
      tech: 'Machine Learning',
      desc: 'Machine learning based diagnosis system for Alzheimer\'s disease.',
    },
    {
      name: 'The Safe Haven (group project)',
      duration: '09/2025 - 12/2025',
      year: '2025',
      tech: 'LLM · Decision Support · Streamlit',
      desc: 'LLM-based decision support for earthquake disaster response. Demo (sleeps when idle, wakes in about a minute): https://thesafehaven.streamlit.app',
    },
  ],

  publications: [
    {
      name: 'A Two-Stage Unsupervised–Supervised Learning Framework Based on the OPTICS Clustering Algorithm for Monitoring Baby Sun Rose (Mesembryanthemum cordifolium) Plants in a Deep-Water Culture Hydroponic System Using Arduino Sensor Data',
      duration: 'Accepted, in press · Journal of Agricultural Sciences (Tarım Bilimleri Dergisi)',
      year: '2026',
      tech: 'Research Paper',
      desc: 'Research on automated hydroponic monitoring, control, and system optimization.',
    },
    {
      name: 'System-Prompt Hardening Against Single-Turn Jailbreak and Prompt-Injection Attacks: An Evaluation Across Local and Cloud-Hosted LLMs',
      duration: 'Published · IEEE Access · 12/2026',
      year: '2026',
      tech: 'Security Research',
      desc: 'Tests a hardened system prompt (CyberSec ArcShield) against 3,200 jailbreak and prompt-injection attacks on eleven local and cloud-hosted LLMs; attack success fell from 9.84% to 2.26%. Open access: https://doi.org/10.1109/ACCESS.2026.3766009',
    },
    // Hidden for now: going to a different journal. Put the new journal in duration and uncomment.
    // {
    // name: 'A Hybrid Rule-Based and Machine Learning Framework for Current Renal Phenotyping and Next-Test Acute Creatinine Rise Forecasting',
    // duration: 'Submitted to CMES',
    // year: '2026',
    // tech: 'Medical AI',
    // desc: 'NephroCareAI study: rule-based renal phenotypes plus machine learning that forecasts an acute creatinine rise at the next lab test.',
    // },
  ],
};

module.exports = { CONFIG };
