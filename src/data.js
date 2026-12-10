// Edit your content here. Everything on the page comes from this file.
export const profile = {
  name: 'Kaustubh Gawade',
  role: 'Backend Engineer',
  email: 'you@example.com', // TODO: put your real email
  github: 'https://github.com/KaustubhGawade1',
  linkedin: 'https://www.linkedin.com/in/kaustubh-gawade-300004305/',
  resume: '/Kaustubh_Resume.pdf', // put the PDF in /public
  intro:
    'Architecting cloud-native backends and AI-powered APIs. Specialized in Java, Spring Boot, and scalable AWS infrastructure. Turning complex backend challenges into reliable solutions.',
  focus: 'Scalable, secure backend services on AWS, with retrieval-based AI built in from the start.',
  cgpa: '8.15',
};
export const stack = ['Java','Python','FastAPI','PyTorch','Spring Boot','Spring AI','Amazon Bedrock','RAG','pgvector','PostgreSQL','JWT','Microservices','AWS EC2/S3/RDS','Docker','Kubernetes','MCP','LangChain'];
export const certs = [
  { title: 'AI Practitioner', url: 'https://www.credly.com/badges/144b1a2c-d74f-4c19-b0ff-e60a6db70905' },
  { title: 'Cloud Practitioner', url: 'https://www.credly.com/badges/daba03ad-0f1b-4143-a4c6-37ce8b1e8cc6' },
];
export const journey = [
  { time: 'Lead', title: 'Technical Team Lead', role: 'RSCOE Mathematics Club', text: "Led the technical work for the college's Mathematics Club." },
  { time: 'Intern', title: 'FarmDidi', role: 'Internship', text: 'Built workflow tools with Zoho Creator and Deluge scripting.' },
  { time: '2023–27', title: 'B.Tech, CS & Business Systems', role: "JSPM's RSCOE, Pune", text: 'Specializing in backend engineering, microservices and cloud. CGPA 8.15.' },
];
// href = source code, live = deployed demo (both optional)
export const projects = [
  { pill: 'Microservices', title: 'Microservices Asset Management Platform', tint: '#fde3da',
    href: 'https://github.com/KaustubhGawade1/Microservices-based-Asset-Management-Platform',
    live: 'https://assetflow-platform-ur2t.onrender.com',
    text: 'Microservices platform for tracking assets. Service discovery moved from Eureka to Kubernetes, and it is being upgraded into an MCP server so AI tools can query it directly.',
    tags: ['Java','Spring Boot','Kubernetes','MCP'] },
  { pill: 'AI · Backend', title: 'Samadhan Setu: Civic Grievance & Triage Platform', tint: '#e4e8ff', href: null,
    text: 'Async FastAPI and PostgreSQL backend with an autonomous SLA daemon and human-in-the-loop officer override. A trilingual (English, Hindi, Marathi) priority engine uses an explainable 6-factor score. SBERT embeddings with geospatial clustering catch duplicates, and YOLOv8 with perceptual hashing blocks tampered resolution proofs.',
    tags: ['Python','FastAPI','PostgreSQL','PyTorch','SBERT','YOLOv8'] },
  { pill: 'Cloud · RAG', title: 'Cloud-Based Document Management System with AI-Powered Search', tint: '#dff5e7',
    href: 'https://github.com/KaustubhGawade1/Notepad',
    text: 'Document and notes platform with JWT auth and per-user access control. A Spring AI RAG pipeline on Amazon Bedrock and pgvector answers natural-language questions from uploaded notes, cutting search latency by 30%. Runs on AWS EC2 in a custom VPC with RDS and S3.',
    tags: ['Java','Spring Boot','Spring AI','Bedrock','pgvector','AWS'] },
];
