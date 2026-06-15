import { FaAws, FaAward, FaCertificate } from 'react-icons/fa6';

export const certifications = [
  {
    id: 'aws-developer',
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    icon: FaAws,
    accent: '#FF9900',
    featured: true,
  },
  {
    id: 'aws-ai-developer',
    name: 'AWS Certified AI Developer',
    issuer: 'Amazon Web Services',
    icon: FaAws,
    accent: '#FF9900',
    featured: true,
  },
  {
    id: 'sap-genai',
    name: 'SAP Certified Generative AI Developer',
    issuer: 'SAP',
    icon: FaAward,
    accent: '#0FAAFF',
    featured: true,
  },
  {
    id: 'nptel-java',
    name: 'Programming in Java',
    issuer: 'NPTEL',
    icon: FaCertificate,
    accent: '#3B82F6',
    featured: false,
  },
];
