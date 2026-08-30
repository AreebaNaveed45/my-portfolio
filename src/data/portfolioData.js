export const profile = {
  name: 'Areeba',
  role: 'Software Engineer',
  tagline: 'React Native Developer • Mobile Engineer',
  status: 'Available for opportunities',
  location: 'Pakistan',
  heroSummary:
    'Software Engineer & React Native developer passionate about building high-performance, responsive, and user-focused mobile applications.',
  summary:
    "I'm a Software Engineer and React Native developer with over 1.5+ years of hands-on experience building and shipping cross-platform mobile applications. I graduated with a BS in Computer Science from Lahore College For Women University with a 3.70 CGPA and I was recognized with a Roll of Honour Award for academic performance during my degree. My experience includes developing mobile applications from UI implementation and API integration to testing, deployment, and maintenance.\n\nMy technical skills include React Native, Redux Toolkit, Firebase Authentication, Firestore, Firebase Cloud Messaging, Supabase, SQL/SQLite, Flask, and AI integrations. I've worked on applications involving real-time GPS tracking, location-based services, push notifications, biometric authentication, shift management, image and document processing, secure API integrations, and third-party services. I've also developed AI-powered chatbot functionality and worked on full-stack features connecting mobile applications with backend services and databases.\n\nI focus on building applications that are performant, reliable, user-friendly, and maintainable. I enjoy solving technical problems, learning new technologies, and writing clean, scalable code that is easy to understand and build upon.\n\nCurrently open to Software Engineer, Mobile App Developer, and AI/ML Engineer Roles, where I can continue growing in algorithms, system design, mobile engineering, and production-grade AI solutions.",
  summaryParagraphs: [
    "I'm a Software Engineer and React Native developer with over 1.5+ years of hands-on experience building and shipping cross-platform mobile applications. I graduated with a BS in Computer Science from Lahore College For Women University with a 3.70 CGPA and I was recognized with a Roll of Honour Award for academic performance during my degree. My experience includes developing mobile applications from UI implementation and API integration to testing, deployment, and maintenance.",
    "My technical skills include React Native, Redux Toolkit, Firebase Authentication, Firestore, Firebase Cloud Messaging, Supabase, SQL/SQLite, Flask, and AI integrations. I've worked on applications involving real-time GPS tracking, location-based services, push notifications, biometric authentication, shift management, image and document processing, secure API integrations, and third-party services. I've also developed AI-powered chatbot functionality and worked on full-stack features connecting mobile applications with backend services and databases.",
    "I focus on building applications that are performant, reliable, user-friendly, and maintainable. I enjoy solving technical problems, learning new technologies, and writing clean, scalable code that is easy to understand and build upon.",
    "Currently open to Software Engineer, Mobile App Developer, and AI/ML Engineer Roles, where I can continue growing in algorithms, system design, mobile engineering, and production-grade AI solutions.",
  ],
  stats: [
    { value: '1.5+', label: 'Years Experience' },
    { value: '3', label: 'Apps on Play Store & App Store' },
    { value: '5+', label: 'Apps Shipped' },
  ],
  resumeUrl: '/resume.pdf',
  contact: {
    email: 'areebanaveed4545@gmail.com',
    phone: '+92 324 5143245',
    linkedin: 'linkedin.com/in/areeba-naveed-626aaa269',
    linkedinUrl: 'https://linkedin.com/in/areeba-naveed-626aaa269',
    github: 'github.com/AreebaNaveed45',
    githubUrl: 'https://github.com/AreebaNaveed45',
  },
}

export const experience = [
  {
    role: 'Mobile App Developer',
    company: 'Wateen Telecom Limited',
    period: 'Jan 2026 — Present',
    current: true,
    points: [
      'Responsible for developing cross-platform mobile applications using React Native.',
      'Ensuring consistent UI/UX while handling the full lifecycle including UI design, API integration, deployment, and maintenance.',
    ],
  },
  {
    role: 'React Native Developer',
    company: 'CodeNax Company · Onsite',
    period: 'Jun 2024 — Nov 2024',
    current: false,
    points: [
      'Developed mobile applications using React Native.',
      'Integrated RESTful APIs, third-party APIs, and libraries; managed navigation and UI design using React Native components.',
      'Connected mobile apps to backend services by consuming RESTful APIs and handling JSON data parsing.',
      'Worked with Supabase to manage user authentication services.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Codiveo Company · Onsite',
    period: 'Jun 2023 — Sep 2023',
    current: false,
    points: [
      "Developed comprehensive website designs aligned with the company's goals and objectives.",
    ],
  },
]

export const education = [
  {
    school: 'Lahore College For Women University',
    degree: "Bachelor's Degree in Computer Science",
    detail: 'Completed · CGPA 3.70 / 4.0',
    period: '2021 — 2025',
  },
  {
    school: 'Government Graduate College',
    degree: 'Intermediate in Computer Science',
    detail: 'Grade A+',
    period: '2019 — 2021',
  },
]

export const skillGroups = [
  {
    title: 'Mobile & Frontend',
    skills: [
      { name: 'React Native', level: 92 },
      { name: 'Cross-Platform (iOS/Android)', level: 90 },
      { name: 'JavaScript', level: 90 },
      { name: 'React', level: 85 },
      { name: 'Redux Toolkit', level: 82 },
      { name: 'HTML / CSS', level: 88 },
    ],
  },
  {
    title: 'Backend and Cloud',
    skills: [
      { name: 'Supabase', level: 85 },
      { name: 'SQL', level: 78 },
      { name: 'SQLite', level: 75 },
      { name: 'Flask (Python)', level: 70 },
      { name: 'Firebase (Auth, Firestore, FCM)', level: 92 },
      { name: 'Push Notifications', level: 85 },
    ],
  },
  {
    title: 'Core & Tooling',
    skills: [
      { name: 'AI-Native Development (Cursor / Copilot)', level: 85 },
      { name: 'Git / GitHub', level: 88 },
      { name: 'VS Code', level: 90 },
      { name: 'Android Studio', level: 88 },
      { name: 'Xcode', level: 85 },
    ],
  },
]

export const projects = [
  {
    name: 'FieldHub App',
    tag: 'Mobile Application',
    status: 'Production',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wateen_tracking_app&hl=en',
    description:
      'A field-operations mobile app built in React Native with real-time GPS tracking, push notifications, and secure biometric shift management.',
    points: [
      'Built with consistent UI/UX and Redux Toolkit, handling the full lifecycle from design to deployment.',
      'Implemented push notifications for real-time alerts and task updates.',
      'Integrated Google Maps with live GPS tracking and in-app camera for photo capture and upload.',
      'Added biometric authentication (Fingerprint / Face ID) for secure shift start/end.',
    ],
    tech: ['React Native', 'Redux Toolkit', 'Google Maps', 'Biometrics'],
  },
  {
    name: 'Wateen KamHub',
    tag: 'Mobile Application',
    status: 'Production',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wateen.tms.app',
    description:
      'Cross-platform field workforce app built for Wateen Telecom with a consistent, streamlined UI/UX.',
    points: [
      'Built cross-platform using React Native with Redux Toolkit for predictable state management.',
      'Handled the full lifecycle including UI design, API integration, deployment, and maintenance.',
    ],
    tech: ['React Native', 'Redux Toolkit', 'REST APIs'],
  },
  {
    name: 'BreatheSafe',
    tag: 'Final Year Project',
    status: 'FYP',
    videoUrl: '/breathesafe-demo.mp4',
    description:
      'A full-stack AQI monitoring platform with map-based search, pollution trend analytics, and an AI health assistant.',
    points: [
      'Full-stack app with a Flask (Python) backend and a React + Tailwind CSS frontend, backed by SQLite.',
      'AQI search by location on an interactive map, with pollution trend visuals and a top-15 most-polluted-cities ranking for Pakistan.',
      'User authentication plus a Gemini-powered chatbot for health recommendations with persistent chat history.',
    ],
    tech: ['React', 'Flask', 'Tailwind CSS', 'SQLite', 'Gemini API'],
  },
  {
    name: 'EaseHub App',
    tag: 'Mobile Application',
    status: 'Production',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wateen.easehub',
    description:
      'The Salestrax module of Wateen\u2019s EaseHub platform, focused on field sales workflows.',
    points: [
      'Developed the Salestrax module of the Wateen EaseHub app using React Native.',
      'Handled the full lifecycle including UI design, API integration, and maintenance.',
    ],
    tech: ['React Native', 'REST APIs'],
  },
  {
    name: 'Pet App',
    tag: 'Android Application',
    status: 'UI Build',
    scrollToFirst: true,
    description:
      'A pet-products e-commerce UI concept for Android, focused on a clean, responsive shopping experience.',
    points: [
      'Built a pet products e-commerce app UI for Android using React Native.',
      'Designed a responsive, user-friendly UI with custom React Native components, libraries, and APIs.',
      'Integrated Supabase for user authentication.',
    ],
    tech: ['React Native', 'Supabase'],
  },
]

export const certifications = [
  {
    title: 'Roll of Honour Award',
    org: 'Lahore College For Women University',
    image: '/cert-roll-of-honour.png',
    description:
      "Awarded for outstanding academic performance during my bachelor's degree program.",
  },
  {
    title: 'Introduction to Frontend Development',
    org: 'Coursera',
    image: '/cert-meta-frontend.png',
    description: 'Course covering the fundamentals of modern frontend development.',
  },
  {
    title: 'Certified Python Elementary Programmer',
    org: 'Python Career Trainers',
    image: '/cert-python-cpep.png',
    description: 'Certification in the Python programming language.',
  },
  {
    title: 'Introduction to Prompt Engineering for Generative AI',
    org: 'LinkedIn Learning',
    image: '/cert-linkedin-prompt-eng.png',
    description:
      'Skills in designing effective prompts for LLMs, prompt optimization, and generative AI workflows.',
  },
  {
    title: 'React Native Ecosystem and Workflow',
    org: 'LinkedIn Learning',
    image: '/cert-linkedin-react-native.png',
    description:
      'Deepened understanding of React Native, cross-platform development, and mobile deployment workflows.',
  },
  {
    title: 'Claude Code 101',
    org: 'Anthropic',
    image: '/cert-claude-code.jpg',
    description:
      'Practical skills in AI-assisted software development and integrating AI coding assistants into modern workflows.',
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
