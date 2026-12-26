import {
  Award,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Phone,
} from 'lucide-react';

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievement', label: 'Achievement' },
  { id: 'leadership', label: 'Leadership' },
];

export const rotatingTitles = [
  'AI Agents Builder',
  'Python & FastAPI Developer',
  'Computer Vision & IoT Engineer',
  'AWS & Docker Learner',
];

export const stats = [
  { label: 'Featured Projects', value: 3, suffix: '' },
  { label: 'Offline Pytest Suite', value: 110, suffix: '' },
  { label: 'HackDrift 2026 Runner-Up', value: 1, suffix: '' },
  { label: 'Verified Certificates', value: 3, suffix: '' },
];

export const education = [
  {
    institution: 'Mohan Babu University',
    location: 'Tirupati, Andhra Pradesh',
    degree: 'B.Tech in Electronics and Communication Engineering',
    score: 'CGPA: 8.73 / 10.0',
    period: 'May 2027',
  },
  {
    institution: 'Viswasai Junior College',
    location: 'Nellore, Andhra Pradesh',
    degree: 'Intermediate',
    score: 'Percentage: 95.3%',
    period: 'Mar 2023',
  },
  {
    institution: 'Ratnam High School',
    location: 'Nellore, Andhra Pradesh',
    degree: 'SSC',
    score: 'Percentage: 100%',
    period: 'Jun 2021',
  },
];

export const skillGroups = [
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    skills: [
      { name: 'AI Agents (smolagents, ReAct)', level: 86 },
      { name: 'Custom @tool Creation', level: 84 },
      { name: 'MediaPipe FaceLandmarker', level: 82 },
      { name: 'Python', level: 88 },
      { name: 'OOP & Problem Solving', level: 82 },
    ],
  },
  {
    title: 'Backend, Cloud & Data',
    icon: Cloud,
    skills: [
      { name: 'FastAPI & REST APIs', level: 84 },
      { name: 'SQL (PostgreSQL & SQLite)', level: 80 },
      { name: 'AWS Fundamentals', level: 74 },
      { name: 'Docker', level: 76 },
      { name: 'Automated Testing (pytest)', level: 80 },
    ],
  },
  {
    title: 'Web & Developer Tools',
    icon: Code2,
    skills: [
      { name: 'HTML5 & CSS3', level: 86 },
      { name: 'Git & GitHub', level: 84 },
      { name: 'Postman', level: 78 },
      { name: 'VS Code', level: 88 },
      { name: 'IoT Simulation (Wokwi ESP32)', level: 78 },
    ],
  },
];

export const projects = [
  {
    title: 'Safe SQL & Data Analyst Agent',
    description:
      'Natural-language SQL analyst built with Hugging Face smolagents (ToolCallingAgent) and custom @tool functions to generate audited SQL, table previews, and interactive Plotly charts over a 3,590-row demo database or uploaded .db files, backed by two-layer sqlglot read-only guardrails, multi-LLM fallback routing, /guardrail-test, non-root Docker, and 110 offline pytest tests.',
    goal: 'Two-layer read-only guardrails with PII redaction, timeouts, and 110 offline pytest tests.',
    tech: ['Python', 'FastAPI', 'smolagents', 'sqlglot', 'SQLite', 'PostgreSQL', 'Plotly.js', 'pytest', 'Docker'],
    icon: Database,
  },
  {
    title: 'Driver Drowsiness Detection System',
    description:
      'Real-time driver fatigue monitoring app running MediaPipe FaceLandmarker in the browser to compute EAR and rolling PERCLOS while filtering normal blinks, combined with gaze contrast checks, head-pose tracking, fire detection, instant browser alerts, live Geolocation API tracking, and a FastAPI + SQLite emergency dispatch backend.',
    goal: 'Secured Runner-Up at HackDrift 2026 for real-time computer vision and safety architecture.',
    tech: ['MediaPipe FaceLandmarker', 'React', 'TypeScript', 'Python', 'FastAPI', 'SQLite'],
    icon: BrainCircuit,
  },
  {
    title: 'Decentralized Solar P2P Microgrid Platform',
    description:
      'Peer-to-peer solar energy sharing platform enabling neighborhood homes to trade surplus rooftop solar power using a FastAPI backend, React dashboard, Wokwi ESP32 simulation, a shared 25 kWh community battery buffer, and automatic grid islanding to maintain local power during utility blackouts.',
    goal: 'Mid-market tariff ($0.13/kWh) modeling +116% higher seller revenue and 35% lower buyer costs.',
    tech: ['Python', 'FastAPI', 'React', 'Tailwind', 'Wokwi ESP32'],
    icon: Cpu,
  },
];

export const journeyNodes = ['IAM', 'EC2', 'VPC', 'Subnets', 'Route Tables', 'Internet Gateway', 'Security Groups', 'Elastic IP', 'S3'];

export const leadershipItems = [
  {
    role: 'Student Coordinator - AWS Cloud Builder',
    description:
      'Coordinated technical sessions, hands-on workshops, and community events; collaborated with faculty and industry mentors from AWS to promote cloud computing awareness and architecture fundamentals.',
    icon: Network,
  },
];

export const certificates = [
  {
    title: 'HuggingFace AI Agents',
    issuer: 'Hugging Face',
    detail: 'Completed Fundamentals & smolagents (ReAct loop, CodeAgents, and custom @tool creation).',
    icon: Award,
  },
  {
    title: 'Introduction to Design Thinking',
    issuer: 'IUCEE Foundation & Purdue University, USA',
    detail: 'Human-centered problem framing, ideation, and iterative prototyping.',
    icon: Award,
  },
  {
    title: 'STEP English Language Proficiency',
    issuer: 'The Hindu Group',
    detail: 'Certified proficiency in professional English communication.',
    icon: Award,
  },
];

export const contactLinks = [
  { label: 'ivjagadeesh2006@gmail.com', href: 'mailto:ivjagadeesh2006@gmail.com', icon: Mail },
  { label: '+91 7207533150', href: 'tel:+917207533150', icon: Phone },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ivjagadeesh', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/Jagadeesh1512', icon: Github },
  { label: 'Nellore, Andhra Pradesh', href: null, icon: MapPin },
];
