export interface Project {
  title: string
  summary: string
  problem: string
  solution: string
  role: string
  stack: string[]
  live?: string
  repo?: string
  images?: string[]
  more?: string[]
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  text: string
  image?: string
  verify?: string
  main?: boolean
}

export const site = {
  name: 'Alisher Rattar',
  headline: 'Frontend & Hybrid Mobile Developer',
  intro: 'I build responsive web apps and cross-platform mobile apps with React, TypeScript and Tailwind CSS, from the interface down to the REST APIs and cloud sync behind it.',
  email: 'merchantalisher@gmail.com',
  github: 'https://github.com/programmeralisher',
  linkedin: 'https://www.linkedin.com/in/alisher-b50927417/',
  cv: '/Alisher_Rattar_CV.pdf',
  about: [
    'I am a Software Engineering student at the University of Sindh, Jamshoro, and I ship software for real users: an offline-first ledger running in a pharmacy, and a subscription-based credit management app used by 3+ local clients.',
    'I care about apps that keep working on bad connections, so offline-first design, real-time sync and clear interfaces shape most of my work.',
    'Alongside my studies I work part-time as a developer at Infresco, building websites and cross-platform hybrid apps.',
  ],
  strengths: ['Offline-first apps', 'Responsive UI', 'REST API integration', 'Hybrid Android apps', 'Fast delivery', 'Team collaboration'],
  objective: 'To grow into a full-stack engineer who specialises in frontend and cross-platform mobile development, building reliable, well-designed products on cloud-backed and distributed systems.',
  availability: 'I am open to internships, collaboration and freelance projects in web and hybrid app development. Send me a message and I will reply.',
}

export const education = [
  {
    degree: 'Bachelor of Software Engineering',
    school: 'University of Sindh, Jamshoro',
    period: '6th semester, expected graduation 2027',
    highlights: ['Parallel and Distributed Computing', 'Web Engineering: built the USindh Portal as the 5th-semester project', 'Reverse-engineering course: built the J-UniVerse platform'],
  },
  {
    degree: 'Intermediate (FSc)',
    school: "Saint Mary's College, Rawalpindi",
    period: '2021 to 2023',
    highlights: ['Scored 84%', 'Served as head boy', 'Took part in intra-college competitions'],
  },
  {
    degree: 'Matriculation',
    school: 'Allied School, Tandojam campus',
    period: '2018 to 2019',
    highlights: ['Scored 87%', 'Managed school events and stayed active on the creative side', 'Performed in many debate and intra-school competitions'],
  },
  {
    degree: 'Primary education',
    school: 'Community Based High School',
    period: '2011 to 2014',
    highlights: [] as string[],
  },
]

export const skills = [
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Responsive design'] },
  { group: 'Mobile', items: ['Hybrid app development', 'Capacitor (Android)'] },
  { group: 'Backend and databases', items: ['Firebase (Firestore, Auth)', 'Supabase', 'MySQL', 'PHP', 'REST APIs'] },
  { group: 'Distributed systems and cloud', items: ['Real-time sync', 'Offline-first design', 'Cloudflare Workers', 'Docker', 'ngrok', 'Forgejo', 'CI/CD', 'Vercel'] },
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'PHP', 'SQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'MCP servers', 'AI-assisted development'] },
  { group: 'Creative and non-technical', items: ['Public speaking', 'Team collaboration', 'Event management', 'Teaching', 'Designing and editing', 'Video editing', 'Excel', 'Canva', 'CapCut', 'Illustrator', 'Claude Code'] },
]

export const projects: Project[] = [
  {
    title: 'Pharmacy Credit Ledger',
    summary: 'An offline-first khata app for a pharmacy, on web and Android.',
    problem: 'Available credit-tracking apps were either costly subscriptions or cluttered with features that slowed down counter entry, and they stopped working when the internet did.',
    solution: 'A lightweight ledger that works offline, syncs across store devices in real time, and ships as a web app and an Android APK from one codebase.',
    role: 'Designed and built the app end to end: interface, Firebase architecture and Android packaging.',
    stack: ['React 19', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'Firebase Firestore', 'Capacitor', 'Cloudflare Workers'],
    live: 'https://programmeralisher-med-nexus-mobile.zeeshanmedical.workers.dev/',
    repo: 'https://github.com/programmeralisher/med-nexus-mobile',
    images: [1, 2, 3, 4, 5].map((n) => `/images/khatta-${n}.jpg`),
  },
  {
    title: 'SAFEZONE',
    summary: 'An incident management system connecting officers with the community.',
    problem: 'During riots and emergencies, officers and the public need a fast shared channel to report and respond to incidents.',
    solution: 'A web portal with a responsive frontend wired to the backend team\u2019s REST APIs and deployed through a CI/CD pipeline.',
    role: 'Frontend Engineer on a team project during my Trainee Engineer program at Zetsol Technologies, Hyderabad.',
    stack: ['TypeScript', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'CI/CD'],
    repo: 'https://github.com/Safe-Zone-Zetsol/zt-safezone-admin',
    images: ['/images/safezone-1.jpg'],
    more: [2, 3, 4, 5].map((n) => `/images/safezone-${n}.jpg`),
  },
  {
    title: 'USindh Portal',
    summary: 'A multi-role university management portal.',
    problem: 'Faculty and students needed one place for results, attendance, courses and fee documents.',
    solution: 'A responsive PHP and MySQL portal with dashboards for admin, HOD, dean, teacher and student. Students check results, enrol in courses, upload assignments and print fee challans and exam slips (blocked below 70% attendance). Teachers enter marks and attendance.',
    role: 'Built it solo as the 5th-semester Web Engineering project.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    images: ['/images/usindh-2.jpg'],
    more: ['/images/usindh-1.jpg'],
    live: 'https://usindhportalalisher.ifree.page/',
    repo: 'https://github.com/programmeralisher/Usindh_portal',
  },
  {
    title: 'J-UniVerse',
    summary: 'A galaxy-themed platform where students write code and collaborate.',
    problem: 'A reverse-engineering project for a university course: rebuild the core ideas of a code-hosting and collaboration platform.',
    solution: 'A game-style interface where you fly through the Milky Way and land on planets, and each planet is a full section for code, posts and collaboration. A mini GitHub runs on Forgejo in Docker Desktop, exposed through ngrok so my laptop acts as the server.',
    role: 'The frontend was built with AI-assisted coding on Lovable. I set up the self-hosted Forgejo server, Docker, ngrok tunnel and deployment.',
    stack: ['React', 'TypeScript', 'TanStack Start', 'Three.js', 'Tailwind CSS', 'Supabase', 'Forgejo', 'Docker', 'ngrok', 'Cloudflare Workers'],
    live: 'https://programmeralisher-pixel-perfect-pixels.alisher-juniverse.workers.dev/',
    repo: 'https://github.com/programmeralisher/pixel-perfect-pixels/tree/J-UniVerse',
  },
]

export const caseStudy = {
  role: 'I was the only developer on this pharmacy project, from the first conversation about the problem to the Android release.',
  process: [
    'Studied how the shop recorded credit and payments at the counter, and what slowed it down.',
    'Built the core ledger as a web app, then moved storage to Firebase Firestore for multi-device sync.',
    'Packaged the same codebase as an Android app with Capacitor and hosted the web version on Cloudflare Workers.',
    'Created a production branch that replaces hardcoded store details with real Firebase Authentication and shop configuration.',
  ],
  choices: [
    'Firestore with IndexedDB persistence, so the app works offline and reconciles when the connection returns.',
    'Security rules that allow only registered devices, plus a password step for destructive actions.',
    'Soft delete with a password-gated recovery screen, so a mistaken delete never loses history.',
    'One TypeScript codebase for the web app and the Android APK.',
  ],
  challenges: [
    'Keeping balances consistent across several devices that go offline and online at different times.',
    'Making bulk imports safe: entries commit atomically after a confirmation that shows the count, customers and total.',
    'Getting PDF sharing and WhatsApp reminders to work inside the Android WebView.',
  ],
  outcome: [
    'Running on multiple devices in a live pharmacy, replacing a paid and cluttered alternative with a zero-subscription tool.',
    'Counter entry no longer depends on the internet.',
    'Monthly reports, full-shop PDF backups and WhatsApp payment reminders are built in.',
  ],
  captions: ['Dashboard with credit and recovery totals', 'Customer credit list with filters', 'Monthly report with PDF export', 'WhatsApp payment reminders', 'Settings, bulk entry and device activity'],
}

export const experience = [
  { title: 'Developer (part-time)', org: 'Infresco', period: 'July 2026 to present', text: 'Building websites and cross-platform hybrid mobile apps (infresco.me).' },
  { title: 'Trainee Engineer, Full Stack Development', org: 'Zetsol Technologies, Hyderabad', period: '15 June to 30 July 2026', text: 'Worked as a frontend engineer on SAFEZONE, an incident management system. Built the interface with TypeScript and Tailwind CSS, connected REST APIs with the backend developers and shipped through CI/CD.' },
  { title: 'Technical Recruiter', org: 'RippleMatch (outsourced talent sourcing)', period: 'Contract', text: 'Sourced and screened technical candidates in an applicant tracking system and matched them to client requirements.' },
  { title: 'Institutional Engagement Officer', org: 'Indus Youth Welfare Organization', period: '2022 to 2023', text: 'Handled media, meeting scheduling, event tracking and outreach using Excel, Canva and Microsoft Teams.' },
  { title: 'Mathematics Teaching Assistant', org: 'High school', period: '2023', text: 'Taught mathematics at the high school level.' },
]

export const certificates: Certificate[] = [
  { id: 'ai-fundamentals', main: true, title: 'AI Fundamentals', issuer: 'Google, on Coursera', date: '2026', text: 'Course certificate covering the foundations of artificial intelligence, issued by Google through Coursera.', image: '/images/cert-ai.jpg', verify: 'https://coursera.org/verify/KS54HVAHJZ7V' },
  { id: 'trainee-engineer', main: true, title: 'Trainee Engineer Program, Full Stack Development', issuer: 'Zetsol Technologies', date: '15 June to 30 July 2026', text: 'Certificate of completion for the full stack development track, recognising dedication, learning and contribution during the program.', image: '/images/cert-zetsol.jpg' },
  { id: 'efl', main: true, title: 'English as a Foreign Language (EFL)', issuer: 'Dawn Academy', date: '2018', text: 'Attended the EFL course from 4 June to 11 August 2018 and passed the final test with 65%.', image: '/images/cert-efl.jpg' },
  { id: 'event-management', main: true, title: 'Event Management', issuer: 'Indus Youth Welfare Organization', date: '2020', text: 'Certificate of appreciation for services as an organizer and active volunteer of the organization.', image: '/images/cert-event.jpg' },
  { id: 'leadership-bootcamp', main: true, title: 'Leadership Bootcamp', issuer: 'Indus Youth Welfare Organization', date: '2024', text: 'Participant certificate for the leadership bootcamp organized by the organization.' },
  { id: 'rural-development', main: true, title: 'Rural Development: Project Cycle Management', issuer: 'Thardeep Rural Development Programme', date: '26 to 28 November 2024', text: 'Three-day training on Project Cycle Management under the EU-funded CSO\u2019s-BRIDGE program.', image: '/images/cert-trdp.jpg' },
  { id: 'fly-high', title: 'FLY HIGH Event Volunteer', issuer: 'Indus Youth Welfare Organization', date: 'Certificate of appreciation', text: 'Recognised for brilliant performance as an active volunteer and social media manager at the FLY HIGH event.', image: '/images/cert-fly.jpg' },
  { id: 'flood-drive', title: 'Flood Drive Participant', issuer: 'Indus Youth Welfare Organization', date: '4 July to 30 August 2022', text: 'Certificate of appreciation for participating in the organization\u2019s flood drive.', image: '/images/cert-flood.jpg' },
  { id: 'career-counselling', title: 'Career Counselling Workshop Organizer', issuer: 'Youth Development Program Mir Colony', date: '17 January 2021', text: 'Appreciation for outstanding participation as organizer of the Personal Development and Career Counselling Workshop.', image: '/images/cert-mcydp.jpg' },
  { id: 'basic-english', title: 'Basic English Language', issuer: 'Dawn Academy', date: '12 April to 12 June 2016', text: 'Attended the course and passed the final test with 60%.', image: '/images/cert-bel.jpg' },
  { id: 'futsal-camp', title: 'Futsal Training Camp', issuer: 'District Futsal Association Hyderabad', date: '22 to 31 December 2017', text: 'Certificate of participation in the futsal training camp.', image: '/images/cert-futsal.jpg' },
]

export const achievements = [
  { title: '3rd place, Infresco Hackathon', text: 'AI building and development hackathon, June 2026. Built and deployed an AI-assisted attendance monitoring system in 3 hours.' },
  { title: 'Credit management app in live use', text: 'A subscription-based credit management app, built and maintained by me, is used by 3+ local clients.' },
]

export const services = [
  { title: 'Website development', text: 'Fast, responsive sites and web apps built with React, TypeScript and Tailwind CSS.' },
  { title: 'Hybrid mobile apps', text: 'Android apps packaged with Capacitor from a single web codebase.' },
  { title: 'Frontend and API integration', text: 'Clean interfaces connected to REST APIs, Firebase or Supabase backends.' },
]

export interface EventItem {
  id?: string
  title: string
  text: string
  photos: { src: string; alt: string }[]
}

export const events: EventItem[] = [
  {
    title: 'ITCN Asia 2026, Karachi',
    text: 'Attended ITCN Asia, the annual IT and telecom expo, held this year at the Expo Centre Karachi.',
    photos: [
      { src: '/images/expo-byd.jpg', alt: 'Alisher Rattar at the BYD stand at ITCN Asia' },
      { src: '/images/expo-apnic.jpg', alt: 'The APNIC stand at ITCN Asia' },
      { src: '/images/expo-qalb.jpg', alt: 'Visitors at the QALB ERP stand' },
      { src: '/images/expo-hkshah.jpg', alt: 'The H.K. Shah Enterprise networking stand' },
    ],
  },
  {
    title: 'School sessions on STEM, software and AI',
    text: 'Gave sessions at schools about STEM and the scope of software engineering and AI.',
    photos: [{ src: '/images/school.jpg', alt: 'Alisher Rattar presenting a STEM session in a school classroom' }],
  },
  {
    id: 'nop-lums',
    title: 'NOP at LUMS, Lahore, 2022',
    text: 'Spent two weeks on campus at LUMS Lahore as one of a very limited number of participants selected from across Pakistan. Met a diverse group of students, enjoyed the program and learned about technology and science.',
    photos: [1, 2, 3, 4].map((n) => ({ src: `/images/nop-${n}.jpg`, alt: `Participants of the NOP program at LUMS Lahore, photo ${n}` })),
  },
]
