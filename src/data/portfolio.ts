export interface NavItem {
  id: string;
  path: string;
  label: string;
  shortCode: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  credential: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  period: string;
  status: 'Live' | 'Completed' | 'In Progress' | 'Demonstration';
  featured?: boolean;
  summary: string;
  roleNote?: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: {
    problem: string;
    pipeline: {
      step: string;
      title: string;
      detail: string;
    }[];
    outcome: string;
  };
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  period?: string;
  status: string;
  category: 'Lab' | 'Platform' | 'Internship' | 'Hackathon';
  details: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface TerminalLine {
  id: string;
  text: string;
  tone: 'prompt' | 'muted' | 'info' | 'alert' | 'accent' | 'default';
  delayMs: number;
}

export interface SimulationStep {
  id: string;
  stage: string;
  shortLabel: string;
  label: string;
  actor: string;
  detail: string;
  logSnippet: string;
  tone: 'alert' | 'accent';
}

export const PROFILE = {
  name: 'Badige Manoj Kumar',
  shortHandle: 'manojcyber-sec',
  role: 'Aspiring Blue Team Security Analyst',
  location: 'Bengaluru, India',
  availability: 'Seeking an internship or entry-level blue team role',
  degree: 'B.Tech. Computer Science & Engineering (Cybersecurity)',
  university: 'Alliance University, Bengaluru',
  period: 'Aug 2023 – Jul 2027',
  cgpa: '8.2',
  bioLead:
    'I focus on blue team defense: watching what happens across endpoints and networks, turning noisy logs into clear signals, and investigating suspicious behavior methodically.',
  bioBody:
    'Cybersecurity undergraduate at Alliance University, Bengaluru (Aug 2023 – Jul 2027, CGPA 8.2) with hands-on practice in security monitoring, threat detection, vulnerability analysis, and security automation. I also maintain strong foundational knowledge of application security (OWASP Top 10, HTTP/HTTPS, REST APIs, and authentication). My goal is to contribute in an internship or entry-level blue team role.',
  focusAreas: [
    'Security monitoring',
    'Threat detection',
    'Log analysis',
    'Incident response',
    'Application security fundamentals',
  ],
  email: 'manojkumar.badige2232@gmail.com',
  phone: '+91 76010 44138',
  phoneHref: 'tel:+917601044138',
  whatsappUrl:
    'https://wa.me/917601044138?text=Hi%20Manoj%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
  linkedinUrl: 'https://linkedin.com/in/manojkumarbadige',
  githubUrl: 'https://github.com/manojcyber-sec',
  resumePath: `${import.meta.env.BASE_URL}Manoj_Kumar_Cybersecurity_Application_Security_Resume.pdf`,
  resumeFilename: 'Manoj_Kumar_Cybersecurity_Application_Security_Resume.pdf',
} as const;

export const EDUCATION: EducationItem[] = [
  {
    id: 'alliance-univ',
    institution: 'Alliance University',
    location: 'Bengaluru, India',
    credential: 'B.Tech. Computer Science & Engineering (Cybersecurity)',
    period: 'Aug 2023 – Jul 2027',
    score: 'CGPA: 8.2',
  },
  {
    id: 'nri-junior',
    institution: 'NRI Junior College',
    location: 'Guntur, India',
    credential: '12th Grade (MPC)',
    period: 'Jul 2021 – May 2023',
    score: '84.3%',
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', path: '/', label: 'Home', shortCode: '00' },
  { id: 'about', path: '/about', label: 'About', shortCode: '01' },
  { id: 'skills', path: '/skills', label: 'Skills', shortCode: '02' },
  { id: 'projects', path: '/projects', label: 'Projects', shortCode: '03' },
  { id: 'credentials', path: '/credentials', label: 'Credentials', shortCode: '04' },
  { id: 'contact', path: '/contact', label: 'Contact', shortCode: '05' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'sec-ops',
    title: 'Security operations',
    code: 'SOC // 01',
    description: 'Defensive monitoring workflows, triage logic, and attacker framework mapping.',
    skills: [
      'SIEM monitoring',
      'Log analysis',
      'Alert triage',
      'Incident response fundamentals',
      'Threat detection',
      'Phishing analysis',
      'MITRE ATT&CK',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    code: 'OPS // 02',
    description: 'Hands-on lab utilities for telemetry collection, packet capture, and inspection.',
    skills: [
      'Splunk (basic)',
      'Sysmon',
      'Wireshark',
      'Nmap',
      'Kali Linux',
      'Burp Suite (basic)',
    ],
  },
  {
    id: 'threat-intel',
    title: 'Threat intelligence',
    code: 'CTI // 03',
    description: 'Enriching alerts with indicator reputation and external context during triage.',
    skills: ['IOC analysis', 'VirusTotal', 'AbuseIPDB'],
  },
  {
    id: 'app-sec',
    title: 'Application security',
    code: 'APP // 04',
    description: 'Foundational knowledge of web attack classes, authentication, and REST API security.',
    skills: [
      'OWASP Top 10 fundamentals',
      'SQL injection',
      'XSS',
      'IDOR',
      'CSRF',
      'Authentication and session management',
      'REST API security',
    ],
  },
  {
    id: 'systems-net',
    title: 'Systems and networking',
    code: 'NET // 05',
    description: 'Operating system telemetry and protocol fundamentals behind defensive analysis.',
    skills: [
      'Linux',
      'Windows Event Logs',
      'TCP/IP',
      'DNS',
      'HTTP/HTTPS',
      'Network analysis',
      'Vulnerability analysis',
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    code: 'DEV // 06',
    description: 'Scripting, lightweight web dashboards, data querying, and version control.',
    skills: ['Python', 'SQL', 'Bash', 'Flask', 'HTML', 'CSS', 'Git', 'GitHub'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fuztik-storefront',
    title: 'Fuztik — React E-Commerce Storefront',
    category: 'Live Web Application · Frontend Engineering',
    period: 'Live Deployment',
    status: 'Live',
    summary:
      'Client-side React e-commerce storefront featuring a 12-item gadget catalog, interactive HTML5 canvas 3D product viewer, multi-facet filtering and sorting, cart persistence, validated checkout with promo & GST calculation, and automatic Netlify deployment.',
    highlights: [
      'App shell wrapped in BrowserRouter and StoreProvider with persistent Navbar, Footer, CartDrawer, Toast alerts, and SPA _redirects fallback on Netlify',
      'Full route structure covering storefront (/, /products, /product-details, /checkout), info & support pages, account UI screens, and 404 fallback',
      '12-item catalog in catalog.js with variants, specs, 20% OFF promos, and StoreContext state persisted in localStorage (fuztik_cart_v1, fuztik_orders_v1)',
      'Multi-facet filtering and sorting by category, price range, rating, stock, brand, search query, and URL hash/query params',
      'Checkout flow with shipping validation, Standard/Express delivery, FUZTIK10 promo code math, included 18% GST breakdown, and order confirmation',
      'Interactive HTML5 <canvas> 3D product viewer (viewer3d.js) with 360° pointer drag, preset camera angles, 360° Spin, live color finishes, and Studio Photo fallback',
      'Shared RegExp form validation (email, Indian mobile, strong passwords) with formatINR pricing and IntersectionObserver scroll reveals (runs purely in browser, no backend API yet)',
    ],
    stack: ['React', 'React Router', 'Context API', 'HTML5 Canvas', 'JavaScript', 'Netlify'],
    liveUrl: 'https://fuztik.netlify.app/',
    githubUrl: 'https://github.com/manojcyber-sec/React-Frontend',
  },
  {
    id: 'ransomware-detection',
    title: 'AI-Powered Early Ransomware Detection & Response Platform',
    category: '4-Member Demonstration Project · ML & Prevention',
    period: 'Jan 2026 – Mar 2026',
    status: 'Demonstration',
    summary:
      'Monitors system activity, extracts behavioral features (entropy, CPU, file rename, and encryption keywords), classifies risk with Random Forest into Normal, Suspicious, High Risk, and Ransomware, streams real-time Socket.IO alerts to a Flask dashboard, and triggers automated endpoint containment.',
    roleNote:
      'My primary contribution was the prevention engine: honeypot bait files, malicious process termination, file backup and quarantine, and network isolation.',
    highlights: [
      'Behavioral feature extraction across file entropy, CPU usage, rename bursts, and encryption-related keywords',
      'Random Forest classifier producing risk probability across Normal, Suspicious, High Risk, and Ransomware tiers',
      'Real-time Flask + Socket.IO dashboard for critical-threat monitoring and alert visibility',
      'Honeypot bait files designed to trigger early detection of ransomware-like file modification',
      'Automated containment actions: high-risk process termination, protected-folder access restriction, file backup & quarantine, and network isolation',
      'Includes data collection and model training scripts (data_collector.py, train_models.py, ai_engine.py, app.py)',
    ],
    stack: ['Python', 'Flask', 'Random Forest', 'Socket.IO', 'psutil'],
    githubUrl: 'https://github.com/manojcyber-sec/AI_Ransomware_Platform',
  },
  {
    id: 'soc-analyst-assistant',
    title: 'AI-Powered SOC Analyst Assistant',
    category: 'Featured Case Study · Blue Team Tooling',
    period: 'Mar 2026 – May 2026',
    status: 'Completed',
    featured: true,
    summary:
      'Processes Windows Security Event Logs, detects brute-force patterns with real-time alerts, enriches suspicious IPs using VirusTotal and AbuseIPDB, and automates incident write-ups with Groq LLM summaries and one-click PDF reports.',
    highlights: [
      'Processes Windows Event Logs and raises real-time alerts for suspicious authentication activity',
      'Integrates VirusTotal and AbuseIPDB APIs for IOC enrichment and reputation analysis',
      'Implements brute-force detection logic and LLM-based attack classification with response guidance',
      'Stores investigation history locally in SQLite with one-click PDF report generation',
    ],
    stack: ['Python', 'Flask', 'Groq AI', 'SQLite', 'VirusTotal', 'AbuseIPDB'],
    githubUrl: 'https://github.com/manojcyber-sec/SOC-Analyst-Assistant',
    caseStudy: {
      problem:
        'Reviewing raw Windows Security Event Logs manually slows down initial triage. Gathering IP reputation across separate portals and formatting an incident write-up adds repetitive work during brute-force investigations.',
      pipeline: [
        {
          step: '01',
          title: 'Ingest Windows Logs',
          detail: 'Reads Windows Security Event Log entries via Flask and isolates authentication events for review.',
        },
        {
          step: '02',
          title: 'Detect Brute Force',
          detail: 'Flags clusters of failed logons (Event ID 4625) and correlates subsequent successful logons (Event ID 4624).',
        },
        {
          step: '03',
          title: 'Enrich Source IPs',
          detail: 'Queries VirusTotal and AbuseIPDB APIs for observed external IPs to attach reputation and threat context.',
        },
        {
          step: '04',
          title: 'Summarize & Export PDF',
          detail: 'Saves findings in SQLite, generates Groq AI triage summaries and response actions, and exports a PDF report.',
        },
      ],
      outcome:
        'Combines event parsing, brute-force detection, external threat intelligence lookups, and one-click PDF reporting inside one cohesive Flask workflow built for blue team learning and demonstration.',
    },
  },
  {
    id: 'keylogger-detection',
    title: 'Keylogger Detection System',
    category: 'Endpoint Monitoring Tool',
    period: 'Nov 2025',
    status: 'Completed',
    summary:
      'Real-time process monitoring system that identifies potential keylogger behavior using process analysis, keyword matching, whitelisting, and a Flask alert dashboard.',
    highlights: [
      'Real-time process inspection built with psutil',
      'Process filtering and keyword matching to flag suspicious activity',
      'Whitelisting controls to suppress known-good applications',
      'Flask-based dashboard displaying live monitoring status and security alerts',
    ],
    stack: ['Python', 'psutil', 'Flask'],
    githubUrl: 'https://github.com/manojcyber-sec/keylogger-detection-tool',
  },
  {
    id: 'agentic-dfir-platform',
    title: 'Agentic Digital Forensics and Incident Response Platform',
    category: '4-Member Capstone Project',
    period: 'Ongoing',
    status: 'In Progress',
    summary:
      'An active 4-member academic capstone exploring digital forensics and incident response workflows. Repository link will be published when ready.',
    highlights: [
      'Collaborative 4-member academic capstone',
      'Focused on structured digital forensics and incident response workflows',
      'Currently in active development',
    ],
    stack: ['DFIR', 'Incident Response', 'Capstone'],
  },
];

export const TRAINING_ITEMS: TrainingItem[] = [
  {
    id: 'home-lab',
    title: 'Blue Team Home Lab',
    organization: 'Self-Directed Lab Environment',
    status: 'Active',
    category: 'Lab',
    details: [
      'Configured Kali Linux and Windows 10 virtual machines for defensive security exercises',
      'Integrated Sysmon with Windows Event Logs to improve endpoint visibility',
      'Forwarded telemetry into Splunk for basic search, alerting, and log analysis practice',
    ],
    linkUrl: 'https://github.com/manojcyber-sec/soc-homelab',
    linkLabel: 'View soc-homelab repo',
  },
  {
    id: 'tryhackme',
    title: 'TryHackMe Learning Paths',
    organization: 'TryHackMe',
    status: 'SOC Level 1 in progress',
    category: 'Platform',
    details: [
      'Pre-Security path — completed',
      'SOC Level 1 path — in progress',
    ],
  },
  {
    id: 'ibm-skillsbuild',
    title: 'AI Sustainability Virtual Internship',
    organization: 'IBM SkillsBuild',
    period: 'Dec 2025 – Jan 2026',
    status: 'Completed',
    category: 'Internship',
    details: [
      'Completed the virtual internship program focused on applied AI and sustainability concepts',
    ],
  },
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon (SIH) 2025',
    organization: 'Alliance University, Bengaluru',
    period: '2025',
    status: 'Participant',
    category: 'Hackathon',
    details: [
      'Collaborated in a 5-member team to design a digital learning platform for rural schools',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-cyber',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    focus: 'Blue Team & Foundations',
  },
  {
    id: 'ms-sc-900',
    title: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)',
    issuer: 'Microsoft',
    focus: 'Security, Compliance & Identity',
  },
  {
    id: 'oci-genai',
    title: 'Oracle Cloud Infrastructure 2025 Generative AI Professional',
    issuer: 'Oracle',
    focus: 'Cloud & Generative AI',
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Essentials',
    issuer: 'Coursera',
    focus: 'Security Fundamentals',
  },
  {
    id: 'dsa-coursera',
    title: 'Data Structures & Algorithms',
    issuer: 'Coursera',
    focus: 'Computer Science Core',
  },
  {
    id: 'coa-coursera',
    title: 'Computer Organization & Architecture',
    issuer: 'Coursera',
    focus: 'Systems Architecture',
  },
  {
    id: 'ml-nptel',
    title: 'Machine Learning',
    issuer: 'NPTEL',
    focus: 'Applied ML',
  },
];

/**
 * Sample Windows Security Event Log triage sequence for illustrative display.
 * Clearly labeled "illustration" in the UI — uses documentation IP range 203.0.113.0/24 (RFC 5737).
 */
export const TERMINAL_TRIAGE_LINES: TerminalLine[] = [
  {
    id: 't1',
    text: '$ python analyze_logs.py --source security_sample.evtx',
    tone: 'prompt',
    delayMs: 240,
  },
  {
    id: 't2',
    text: '[INFO] Parsing Windows Security Event Log stream...',
    tone: 'muted',
    delayMs: 300,
  },
  {
    id: 't3',
    text: '[4625] Failed logon  | acct: admin | src: 203.0.113.42 | sub: 0xC000006A',
    tone: 'alert',
    delayMs: 200,
  },
  {
    id: 't4',
    text: '[4625] Failed logon  | acct: admin | src: 203.0.113.42 | sub: 0xC000006A',
    tone: 'alert',
    delayMs: 170,
  },
  {
    id: 't5',
    text: '[4625] Failed logon  | acct: admin | src: 203.0.113.42 | repeated pattern',
    tone: 'alert',
    delayMs: 190,
  },
  {
    id: 't6',
    text: '[4624] Success logon | acct: admin | src: 203.0.113.42 | LogonType: 10',
    tone: 'alert',
    delayMs: 260,
  },
  {
    id: 't7',
    text: '[RULE] Possible brute-force followed by logon (MITRE T1110)',
    tone: 'accent',
    delayMs: 280,
  },
  {
    id: 't8',
    text: '[TI]   Checking 203.0.113.42 on VirusTotal & AbuseIPDB...',
    tone: 'info',
    delayMs: 320,
  },
  {
    id: 't9',
    text: '[OUT]  Triage note saved -> sqlite://cases | pdf report ready',
    tone: 'accent',
    delayMs: 240,
  },
];

/**
 * Interactive "Attack to detection" replay flow for the featured project.
 * Clearly labeled "simulation" in the UI — uses RFC 5737 documentation IP 203.0.113.42.
 */
export const SIMULATION_STEPS: SimulationStep[] = [
  {
    id: 'failed-logins',
    stage: 'STEP 01',
    shortLabel: 'Event Logs',
    label: 'Failed Logins',
    actor: 'Windows Security Log',
    detail:
      'Repeated failed authentication attempts arrive from an external documentation IP (203.0.113.42), emitting Event ID 4625 records.',
    logSnippet: 'EventID=4625 LogonType=10 SourceIP=203.0.113.42 Status=0xC000006D',
    tone: 'alert',
  },
  {
    id: 'alert',
    stage: 'STEP 02',
    shortLabel: 'Detection',
    label: 'Alert Triggered',
    actor: 'Brute-Force Rule',
    detail:
      'The parser groups failed attempts against a subsequent Event ID 4624 logon from the same IP and raises a high-priority brute-force alert.',
    logSnippet: 'ALERT [T1110] Repeated 4625 followed by 4624 -> SourceIP=203.0.113.42',
    tone: 'alert',
  },
  {
    id: 'triage',
    stage: 'STEP 03',
    shortLabel: 'Enrichment',
    label: 'Automated Triage',
    actor: 'VirusTotal & AbuseIPDB',
    detail:
      'The flagged IP is queried against VirusTotal and AbuseIPDB for reputation context, then stored in SQLite for structured review.',
    logSnippet: 'ENRICH VirusTotal + AbuseIPDB lookup complete -> saved to SQLite',
    tone: 'accent',
  },
  {
    id: 'report',
    stage: 'STEP 04',
    shortLabel: 'PDF Report',
    label: 'Summary & Report',
    actor: 'Groq AI + PDF Export',
    detail:
      'An LLM-assisted analyst summary outlines the timeline and recommended response actions, then exports a one-click PDF incident report.',
    logSnippet: 'EXPORT summary generated (Groq AI) -> incident_report.pdf ready',
    tone: 'accent',
  },
];
