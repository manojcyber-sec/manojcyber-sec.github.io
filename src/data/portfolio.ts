export interface NavItem {
  id: string;
  label: string;
  shortCode: string;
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
  status: 'Completed' | 'In Progress' | 'Demonstration';
  featured?: boolean;
  summary: string;
  roleNote?: string;
  highlights: string[];
  stack: string[];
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
  degree: 'B.Tech CSE (Cybersecurity)',
  university: 'Alliance University, Bengaluru',
  period: '2023–2027',
  cgpa: '8.2',
  bioLead:
    'I focus on blue team defense: watching what happens across endpoints and networks, turning noisy logs into clear signals, and investigating suspicious behavior methodically.',
  bioBody:
    'Currently pursuing a B.Tech in Computer Science and Engineering (Cybersecurity) at Alliance University, Bengaluru (2023–2027, CGPA 8.2). My interests center on security monitoring, threat detection, log analysis, incident response, and application security fundamentals. I enjoy building practical Python tooling that connects Windows telemetry, threat intelligence lookups, and structured triage workflows.',
  focusAreas: [
    'Security monitoring',
    'Threat detection',
    'Log analysis',
    'Incident response',
    'Application security fundamentals',
  ],
  email: 'manojkumar.badige2232@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/manojkumarbadige',
  githubUrl: 'https://github.com/manojcyber-sec',
  resumePath: `${import.meta.env.BASE_URL}Manoj_Kumar_Cybersecurity_Application_Security_Resume.pdf`,
  resumeFilename: 'Manoj_Kumar_Cybersecurity_Application_Security_Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', shortCode: '00' },
  { id: 'about', label: 'About', shortCode: '01' },
  { id: 'skills', label: 'Skills', shortCode: '02' },
  { id: 'projects', label: 'Projects', shortCode: '03' },
  { id: 'training', label: 'Training', shortCode: '04' },
  { id: 'certifications', label: 'Certifications', shortCode: '05' },
  { id: 'contact', label: 'Contact', shortCode: '06' },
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
    description: 'Understanding web attack classes and core authentication and API protections.',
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
    skills: ['Python', 'SQL', 'Bash', 'Flask', 'HTML', 'CSS', 'Git'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'soc-analyst-assistant',
    title: 'AI-Powered SOC Analyst Assistant',
    category: 'Featured Case Study · Blue Team Tooling',
    status: 'Completed',
    featured: true,
    summary:
      'Processes Windows Security Event Logs, detects brute-force patterns, checks suspicious source IPs on VirusTotal and AbuseIPDB, and produces LLM-assisted summaries and downloadable PDF reports.',
    highlights: [
      'Parses Windows Security Event Logs to identify repeated failed logons and subsequent successes',
      'Enriches flagged IP addresses with VirusTotal and AbuseIPDB threat intelligence checks',
      'Stores investigation records locally in SQLite for structured review',
      'Generates readable analyst summaries via Groq and exports structured PDF incident reports',
    ],
    stack: ['Python', 'Flask', 'Groq', 'SQLite'],
    githubUrl: 'https://github.com/manojcyber-sec/SOC-Analyst-Assistant',
    caseStudy: {
      problem:
        'Reviewing raw Windows Security Event Logs manually slows down initial triage. Gathering IP reputation across separate portals and formatting an incident write-up adds repetitive work during brute-force investigations.',
      pipeline: [
        {
          step: '01',
          title: 'Ingest Windows Event Logs',
          detail: 'Reads uploaded Windows Security Event Log entries through a Flask interface and isolates authentication events.',
        },
        {
          step: '02',
          title: 'Detect brute-force activity',
          detail: 'Flags clusters of failed logon attempts (Event ID 4625) and surfaces matching successful logons (Event ID 4624) for priority review.',
        },
        {
          step: '03',
          title: 'Enrich source IPs',
          detail: 'Queries VirusTotal and AbuseIPDB for observed external IPs to attach reputation context before escalation.',
        },
        {
          step: '04',
          title: 'Summarize & export report',
          detail: 'Persists findings in SQLite, creates an LLM triage summary using Groq, and outputs a shareable PDF report.',
        },
      ],
      outcome:
        'Combines event parsing, detection logic, external threat intelligence lookups, and structured reporting into one local Flask workflow designed for blue team learning and demonstration.',
    },
  },
  {
    id: 'ransomware-detection',
    title: 'Ransomware Detection and Response',
    category: '4-Member Demonstration Project',
    status: 'Demonstration',
    summary:
      'A 4-member demonstration project exploring ransomware detection and automated containment responses on endpoints.',
    roleNote:
      'My primary contribution was the prevention engine: honeypot files, process termination, backup and quarantine, and network isolation.',
    highlights: [
      'Honeypot decoy files monitored to catch unauthorized modification quickly',
      'Process termination routines to halt suspected encrypting activity',
      'Backup and quarantine workflow to preserve files and isolate artifacts',
      'Network isolation controls to limit lateral spread during an alert',
    ],
    stack: ['Python', 'Flask', 'Random Forest', 'psutil'],
    githubUrl: 'https://github.com/manojcyber-sec/AI_Ransomware_Platform',
  },
  {
    id: 'keylogger-detection',
    title: 'Keylogger Detection System',
    category: 'Endpoint Monitoring Tool',
    status: 'Completed',
    summary:
      'Monitors running system processes for keylogger indicators using keyword matching, whitelisting controls, and a web interface for alerts.',
    highlights: [
      'Live process monitoring powered by psutil',
      'Keyword matching to surface suspicious process names and command patterns',
      'Whitelisting support to suppress known-good software',
      'Flask web view to display active detection alerts',
    ],
    stack: ['Python', 'psutil', 'Flask'],
    githubUrl: 'https://github.com/manojcyber-sec/keylogger-detection-tool',
  },
  {
    id: 'agentic-dfir-platform',
    title: 'Agentic Digital Forensics and Incident Response Platform',
    category: '4-Member Capstone Project',
    status: 'In Progress',
    summary:
      'An ongoing 4-member capstone project focused on digital forensics and incident response workflows. Repository link will be shared when ready.',
    highlights: [
      'Collaborative 4-member academic capstone',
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
      'Configured Kali Linux and Windows 10 lab machines for defensive exercises',
      'Integrated Sysmon with Windows Event Logs to improve endpoint visibility',
      'Forwarded telemetry into Splunk for basic search and log analysis practice',
    ],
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
    title: 'Smart India Hackathon 2025',
    organization: 'SIH 2025',
    period: '2025',
    status: 'Participant',
    category: 'Hackathon',
    details: [
      'Participated in Smart India Hackathon 2025, collaborating in a team environment to solve a scoped problem statement',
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
    title: 'Microsoft SC-900',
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
    delayMs: 260,
  },
  {
    id: 't2',
    text: '[INFO] Parsing Windows Security Event Log stream...',
    tone: 'muted',
    delayMs: 320,
  },
  {
    id: 't3',
    text: '[4625] Failed logon  | acct: admin | src: 203.0.113.42 | sub: 0xC000006A',
    tone: 'alert',
    delayMs: 210,
  },
  {
    id: 't4',
    text: '[4625] Failed logon  | acct: admin | src: 203.0.113.42 | sub: 0xC000006A',
    tone: 'alert',
    delayMs: 180,
  },
  {
    id: 't5',
    text: '[4625] Failed logon  | acct: admin | src: 203.0.113.42 | repeated pattern',
    tone: 'alert',
    delayMs: 200,
  },
  {
    id: 't6',
    text: '[4624] Success logon | acct: admin | src: 203.0.113.42 | LogonType: 10',
    tone: 'alert',
    delayMs: 280,
  },
  {
    id: 't7',
    text: '[RULE] Possible brute-force followed by logon (MITRE T1110)',
    tone: 'accent',
    delayMs: 300,
  },
  {
    id: 't8',
    text: '[TI]   Checking 203.0.113.42 on VirusTotal & AbuseIPDB...',
    tone: 'info',
    delayMs: 340,
  },
  {
    id: 't9',
    text: '[OUT]  Triage note saved -> sqlite://cases | pdf report queued',
    tone: 'accent',
    delayMs: 260,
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
    label: 'Alert Triggered',
    actor: 'Detection Logic',
    detail:
      'The parser groups failed attempts against a subsequent Event ID 4624 logon from the same IP and raises a high-priority brute-force alert.',
    logSnippet: 'ALERT [T1110] Repeated 4625 followed by 4624 -> SourceIP=203.0.113.42',
    tone: 'alert',
  },
  {
    id: 'triage',
    stage: 'STEP 03',
    label: 'Automated Triage',
    actor: 'Threat Intel & Context',
    detail:
      'The flagged IP is queried against VirusTotal and AbuseIPDB, then recorded in SQLite alongside structured event context.',
    logSnippet: 'ENRICH VirusTotal + AbuseIPDB lookup complete -> saved to SQLite',
    tone: 'accent',
  },
  {
    id: 'report',
    stage: 'STEP 04',
    label: 'Summary & Report',
    actor: 'Groq + PDF Export',
    detail:
      'An LLM-assisted analyst summary explains the timeline and recommended defensive checks, then exports a clean PDF incident report.',
    logSnippet: 'EXPORT summary generated (Groq) -> incident_report.pdf ready',
    tone: 'accent',
  },
];
