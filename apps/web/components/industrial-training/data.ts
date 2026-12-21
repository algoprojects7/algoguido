export type PathwayId = 'internship' | 'professional' | 'industrial';

export type TrackId =
  | 'ai-ml'
  | 'data-science'
  | 'fullstack-cloud'
  | 'security-devops';

export interface ProgramPathway {
  id: PathwayId;
  number: string;
  tag: string;
  title: string;
  programValue: string;
  feeRange: string;
  duration: string;
  description: string;
  features: string[];
}

export interface TechTrack {
  id: TrackId;
  number: string;
  title: string;
  formValue: string;
  scope: string;
  stack: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export const PROGRAM_PATHWAYS: ProgramPathway[] = [
  {
    id: 'internship',
    number: '01',
    tag: 'INDUSTRY INTERNSHIP PROGRAM',
    title: 'Industry Internship (Fee-Based)',
    programValue: 'Industrial Internship',
    feeRange: '₹8,000 – ₹15,000',
    duration: '3 to 6 Months',
    description:
      'A structured, fee-based industry internship where you work on real production codebases, enterprise SaaS modules, and client platforms. Students invest in their career growth — Algoguido provides the professional environment, mentorship, and verifiable certification.',
    features: [
      'Program fee: ₹8,000 – ₹15,000 one-time (based on track & duration).',
      'Production contributions: Write code, design databases, deploy services to Google Cloud.',
      'Mentorship: Daily virtual standups and pull-request code reviews with senior engineers.',
      'Placement support: Letter of Recommendation + LinkedIn endorsement from Algoguido.',
    ],
  },
  {
    id: 'professional',
    number: '02',
    tag: 'INDUSTRY CERTIFICATION',
    title: 'Professional Training & Certifications',
    programValue: 'Professional Training',
    feeRange: '₹5,000 – ₹10,000',
    duration: '8 to 12 Weeks',
    description:
      'Accelerate your career with guided learning models focusing on advanced AI integration, cloud engineering, enterprise data workflows, and modern web application pipelines.',
    features: [
      'Structured modules: Live lectures, interactive labs, and deep dive workshops.',
      'Industry projects: Build portfolio-grade applications (not standard CRUD tasks).',
      'Expert guidance: Interactive instruction by industry professionals.',
      'Credentials: Verifiable blockchain-secured certification on completion.',
    ],
  },
  {
    id: 'industrial',
    number: '03',
    tag: 'UNIVERSITY ALIGNED',
    title: 'Industrial Project Training',
    programValue: 'Academic Project',
    feeRange: '₹3,000 – ₹6,000',
    duration: '6 to 12 Weeks',
    description:
      'Specifically curated for engineering and tech students (B.Tech, M.Tech, MCA, BCA) requiring formal university project submissions, thesis guidance, or structural internships.',
    features: [
      'Formal approval: Receive custom invitation letter, synopsis, and certificate.',
      'Advanced guidance: Assistance with architecture design, sequence flow, and databases.',
      'Project reviews: Regular reviews ensuring high marks during university evaluation.',
      'Verifiable certificate issued upon successful completion of the training module.',
    ],
  },
];

export const TECH_TRACKS: TechTrack[] = [
  {
    id: 'ai-ml',
    number: '01',
    title: 'AI & Machine Learning',
    formValue: 'AI & Machine Learning',
    scope:
      'Build applied LLM workflows, RAG pipelines, computer vision models, and predictive analytics with PyTorch, Scikit-learn, and FastAPI.',
    stack: ['Python', 'PyTorch', 'LangChain / RAG', 'Scikit-learn'],
  },
  {
    id: 'data-science',
    number: '02',
    title: 'Data Science & Analytics',
    formValue: 'Data Science & Analytics',
    scope:
      'Master exploratory data analysis, statistical modelling, BigQuery/SQL pipelines, and interactive BI dashboards.',
    stack: ['Pandas & NumPy', 'SQL / BigQuery', 'Plotly & Seaborn', 'Power BI'],
  },
  {
    id: 'fullstack-cloud',
    number: '03',
    title: 'Full-Stack & Cloud Engineering',
    formValue: 'Full-Stack Engineering',
    scope:
      'Design and ship production web applications with Next.js, NestJS, PostgreSQL/Prisma, Docker, and Google Cloud.',
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'GCP & Docker'],
  },
  {
    id: 'security-devops',
    number: '04',
    title: 'Cloud & Cyber Security',
    formValue: 'Cloud & DevOps',
    scope:
      'Implement network traffic analysis, SIEM log monitoring, CI/CD automation, and cloud infrastructure hardening.',
    stack: ['Wazuh & Suricata', 'Docker & Terraform', 'Linux Security', 'CI/CD'],
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    q: 'What is the program fee structure?',
    a: 'Industry Internship: ₹8,000 – ₹15,000 (one-time, based on track & duration). Professional Training: ₹5,000 – ₹10,000. Industrial/University Training: ₹3,000 – ₹6,000. All fees are paid to Algoguido before the program begins. No hidden charges.',
  },
  {
    q: 'Why is the internship fee-based (students pay Algoguido)?',
    a: 'Algoguido provides access to live production environments, mentorship from senior engineers, dedicated code reviews, real project ownership, and verifiable certificates. This is a professional training investment in your career — not a job placement. You are paying for industry-grade skill development.',
  },
  {
    q: 'Are the programs fully online?',
    a: 'Yes. All our programs are conducted 100% online in remote mode, featuring daily virtual syncs, online code reviews, and remote pair programming sessions. No commute required.',
  },
  {
    q: 'How do I pay the program fee?',
    a: 'After your application is reviewed and you receive the selection confirmation, you can pay online via our secure Razorpay payment link. UPI, debit/credit cards, and net banking are all supported.',
  },
  {
    q: 'Will I receive code reviews and mentorship?',
    a: 'Absolutely. Every enrolled student receives daily virtual standups, thorough pull request reviews from tech leads, and a dedicated mentor throughout the program duration.',
  },
];
