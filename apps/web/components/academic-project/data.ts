export type DomainId =
  | 'data-science'
  | 'ai-ml'
  | 'network-security'
  | 'web-tech';

export interface ProjectDomain {
  id: DomainId;
  number: string;
  title: string;
  shortTitle: string;
  scope: string;
  highlights: string[];
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  topicCount: number;
}

export interface TopicCategory {
  id: string;
  domainId: DomainId;
  title: string;
  subtitle?: string;
  topics: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface DeliverableItem {
  deliverable: string;
  expectedContent: string;
}

export interface TechAreaItem {
  area: string;
  tools: string[];
}

export const PROJECT_DOMAINS: ProjectDomain[] = [
  {
    id: 'data-science',
    number: '01',
    title: 'Data Science and Analytics',
    shortTitle: 'Data Science & Analytics',
    scope:
      'Data collection, data preprocessing, exploratory data analysis, statistical analysis, data interpretation and visualization.',
    highlights: ['EDA & Statistical Modelling', 'Interactive Dashboards', 'Data Storytelling'],
    accentColor: '#C25E1A',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    topicCount: 8,
  },
  {
    id: 'ai-ml',
    number: '02',
    title: 'Artificial Intelligence and Machine Learning',
    shortTitle: 'AI & Machine Learning',
    scope:
      'Development and implementation of AI/ML models, algorithm selection, model training, validation, performance evaluation and applied intelligent systems.',
    highlights: ['Computer Vision & Deep Learning', 'Predictive Analytics', 'XAI & Emerging AI'],
    accentColor: '#0F2942',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-800',
    topicCount: 39,
  },
  {
    id: 'network-security',
    number: '03',
    title: 'Network Security and Cyber Analytics',
    shortTitle: 'Network Security & Cyber',
    scope:
      'Network monitoring, security assessment, traffic and log analysis, intrusion detection, threat identification and cybersecurity analytics.',
    highlights: ['Intrusion Detection (IDS)', 'SIEM & Log Correlation', 'Threat Intelligence'],
    accentColor: '#1E4D40',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-800',
    topicCount: 13,
  },
  {
    id: 'web-tech',
    number: '04',
    title: 'Web Technologies and Application Development',
    shortTitle: 'Web & App Development',
    scope:
      'Design and development of real-world web applications, frontend and backend integration, database management, application deployment, API integration and mobile application development using WebView technology.',
    highlights: ['Full-Stack & REST APIs', 'PWA & Cloud Deployment', 'WebView Mobile Apps'],
    accentColor: '#7C3AED',
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-800',
    topicCount: 13,
  },
];

export const TOPIC_CATEGORIES: TopicCategory[] = [
  {
    id: '2.1-ds',
    domainId: 'data-science',
    title: '2.1 Data Science and Analytics',
    subtitle:
      'Academic focus: data exploration, statistical analysis, interpretation, reporting and visualization. Predictive modelling may be included where appropriate, but the central emphasis should remain on analytical methods.',
    topics: [
      'Data Analysis and Visualization',
      'Student Academic Performance Analysis',
      'Healthcare Data Analysis and Disease-Trend Exploration',
      'Customer Segmentation and Market Analysis',
      'Financial Data Analysis and Forecasting',
      'Sales and Business Performance Analytics',
      'Social Media Data Analysis',
      'Agriculture Data Analysis and Crop-Yield Trend Analysis',
    ],
  },
  {
    id: '2.2-a',
    domainId: 'ai-ml',
    title: 'A. AI in Agriculture',
    subtitle:
      'Projects should demonstrate a defined problem, an appropriate dataset, a suitable modelling approach and measurable evaluation.',
    topics: [
      'Plant Leaf Disease Detection Using Deep Learning and Computer Vision',
      'Crop-Yield Prediction Using Machine Learning',
      'Smart Irrigation Prediction Using AI and Environmental Data',
      'Soil-Quality Analysis and Crop Recommendation System',
      'Agricultural Pest Detection Using Image Classification',
      'Weed Detection and Identification Using Computer Vision',
      'Weather-Based Crop Productivity Prediction',
      'Precision Agriculture Using Satellite and Remote-Sensing Data',
    ],
  },
  {
    id: '2.2-b',
    domainId: 'ai-ml',
    title: 'B. AI in Healthcare and Medical Analytics',
    topics: [
      'Diabetes Risk Prediction Using Machine Learning',
      'Heart-Disease Risk Prediction Using Clinical Data',
      'Brain-Tumour Classification Using MRI Images',
      'Pneumonia Detection Using Chest X-ray Images',
      'Skin-Disease Image Classification Using Deep Learning',
      'Retinal-Disease Detection Using Fundus Images',
      'ECG-Based Cardiac-Abnormality Detection',
      'Medical-Image Segmentation Using Deep Learning',
      'Patient Health-Risk Prediction Using Clinical Data',
    ],
  },
  {
    id: '2.2-c',
    domainId: 'ai-ml',
    title: 'C. Computer Vision and Deep Learning',
    topics: [
      'Real-Time Object Detection and Recognition',
      'Face-Recognition-Based Attendance Management',
      'Traffic-Sign Recognition and Road-Safety Monitoring',
      'Automated Number-Plate Recognition (ANPR)',
      'Human-Activity Recognition Using Computer Vision',
      'Fire and Smoke Detection Using Deep Learning',
      'Defect Detection and Quality Inspection Using AI',
      'Image Classification Using Convolutional Neural Networks (CNNs)',
    ],
  },
  {
    id: '2.2-d',
    domainId: 'ai-ml',
    title: 'D. Predictive Analytics and Intelligent Systems',
    topics: [
      'Electricity-Consumption Forecasting Using Machine Learning',
      'Rainfall Prediction and Weather Analytics',
      'Stock-Market Trend Analysis Using Machine Learning',
      'Road-Accident Risk Prediction',
      'Fraud Detection Using Anomaly-Detection Algorithms',
      'Customer-Churn Prediction and Behavioural Analytics',
      'Air-Quality Prediction and Environmental Monitoring',
    ],
  },
  {
    id: '2.2-e',
    domainId: 'ai-ml',
    title: 'E. Emerging AI Technologies and Advanced Applications',
    topics: [
      'Explainable AI (XAI) for Transparent Machine-Learning Predictions',
      'Federated Learning for Privacy-Preserving AI Applications',
      'Edge AI for Real-Time Intelligent Monitoring',
      'Generative Adversarial Networks (GANs) for Synthetic-Image Generation',
      'Synthetic-Data Generation for Machine-Learning Applications',
      'Transfer Learning for Image Classification and Recognition',
      'Deep-Learning-Based Image Enhancement and Restoration',
    ],
  },
  {
    id: '2.3-sec',
    domainId: 'network-security',
    title: '2.3 Network Security and Cyber Analytics',
    topics: [
      'Network Intrusion Detection System',
      'Network Traffic Monitoring and Analysis',
      'Phishing-Website Detection',
      'Malware Detection and Classification',
      'Cyber Threat Intelligence and Analysis',
      'Anomaly Detection in Network Traffic',
      'Security Information and Event Management (SIEM) Prototype',
      'Log Analysis and Security-Event Monitoring',
      'Vulnerability Assessment and Network-Security Auditing',
      'AI-Based Network Intrusion Detection',
      'SOC Log Analysis and Threat Detection',
      'Network-Behaviour Anomaly Detection',
      'Security-Event Correlation and Incident Monitoring',
    ],
  },
  {
    id: '2.4-web',
    domainId: 'web-tech',
    title: '2.4 Web Technologies and Application Development',
    topics: [
      'Student Management System',
      'Online Examination and Assessment Portal',
      'Hospital and Healthcare Management System',
      'E-Commerce Web Application',
      'Online Job Portal and Recruitment System',
      'School Management and ERP System',
      'Real-Estate Management and Property-Listing Portal',
      'Online Appointment-Booking System',
      'Inventory and Business-Management System',
      'Full-Stack Web Application Development and Deployment',
      'Progressive Web Application (PWA) Development',
      'REST API Development and Integration',
      'Cloud-Based Application Deployment',
    ],
  },
];

export const AIML_IMPLEMENTATION_NOTES: string[] = [
  'IoT sensors and physical hardware are optional unless the approved project specifically requires them. Candidates may use suitable public datasets, historical records or permitted APIs.',
  'For healthcare topics, use appropriately sourced datasets and present outputs as educational or research prototypes, not clinical diagnoses.',
  'For stock-market topics, evaluate models objectively; do not present predictions as guaranteed financial outcomes.',
  'Advanced topics such as federated learning, Edge AI and GANs require suitable prerequisites and should be scoped accordingly.',
];

export const SELECTION_GUIDELINES: string[] = [
  'Select a project topic aligned with the preferred domain, academic background and technical interests.',
  'Choose a topic that can be completed within the available project duration and with the resources accessible to the candidate.',
  'Candidates may propose their own project topics. All proposed topics must be reviewed and approved by the project supervisor before implementation.',
  'The project should address a clearly defined problem and demonstrate practical implementation, analysis or problem-solving.',
  'Use datasets, software, APIs, libraries and other resources responsibly. Cite external datasets, research papers, code libraries and other materials used.',
  'Maintain appropriate project records, including methodology, implementation decisions, test results and progress.',
  'Submit technical documentation and deliver a final project demonstration or presentation.',
  'The project scope and complexity will be determined according to the candidate’s academic level, prerequisites and project duration.',
];

export const APPROVAL_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Domain Selection',
    description: 'Select one preferred domain from the four project domains.',
  },
  {
    step: '02',
    title: 'Topic Selection',
    description: 'Choose a topic from the catalogue or propose an original topic within the selected domain.',
  },
  {
    step: '03',
    title: 'Proposal Submission',
    description:
      'Prepare a concise proposal containing the project title, problem statement, objectives, proposed methodology, required resources and expected outcome.',
  },
  {
    step: '04',
    title: 'Supervisor Review & Approval',
    description:
      'The supervisor evaluates the project’s relevance, feasibility, scope, data availability and academic suitability. Work should begin after approval.',
  },
  {
    step: '05',
    title: 'Implementation & Progress Review',
    description: 'Develop the project according to the approved plan and share progress as required by the supervisor.',
  },
  {
    step: '06',
    title: 'Testing, Evaluation & Documentation',
    description: 'Test the implementation, evaluate results using appropriate methods and prepare the technical report.',
  },
  {
    step: '07',
    title: 'Final Demonstration',
    description: 'Demonstrate the completed project and explain its objectives, methodology, implementation, results and limitations.',
  },
];

export const MINIMUM_DELIVERABLES: DeliverableItem[] = [
  {
    deliverable: 'Problem definition',
    expectedContent: 'Problem statement, project objectives and scope.',
  },
  {
    deliverable: 'Background study',
    expectedContent: 'Relevant literature review or review of existing systems and approaches.',
  },
  {
    deliverable: 'Methodology and design',
    expectedContent: 'Proposed workflow, system architecture, algorithms or implementation plan, as applicable.',
  },
  {
    deliverable: 'Working implementation',
    expectedContent: 'A working prototype, application, analytical workflow or experimental implementation.',
  },
  {
    deliverable: 'Testing and evaluation',
    expectedContent: 'Test cases, model metrics, analytical findings or other appropriate evaluation evidence.',
  },
  {
    deliverable: 'Project documentation',
    expectedContent: 'A structured technical report describing the work, results, limitations and references.',
  },
  {
    deliverable: 'Final presentation',
    expectedContent: 'A demonstration and presentation of the completed project.',
  },
];

export const SUGGESTED_TECH_AREAS: TechAreaItem[] = [
  {
    area: 'Data Science and Analytics',
    tools: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Matplotlib', 'Seaborn', 'Plotly'],
  },
  {
    area: 'Machine Learning',
    tools: ['Python', 'Scikit-learn', 'XGBoost', 'Evaluation Tools'],
  },
  {
    area: 'Deep Learning and Computer Vision',
    tools: ['TensorFlow', 'PyTorch', 'OpenCV'],
  },
  {
    area: 'Explainable AI',
    tools: ['SHAP', 'LIME'],
  },
  {
    area: 'IoT and Edge AI (optional)',
    tools: ['ESP32', 'MQTT', 'Sensor Modules', 'TensorFlow Lite'],
  },
  {
    area: 'Network Security',
    tools: ['Wireshark', 'Nmap', 'Wazuh', 'Suricata', 'Sysmon', 'Python'],
  },
  {
    area: 'Web Application Development',
    tools: ['HTML', 'CSS', 'JavaScript', 'Frontend/Backend Frameworks', 'Databases', 'REST APIs'],
  },
  {
    area: 'Deployment and Demonstration',
    tools: ['Streamlit', 'FastAPI', 'Docker', 'Cloud Hosting'],
  },
];
