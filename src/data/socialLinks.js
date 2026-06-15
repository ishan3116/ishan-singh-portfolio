import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6';

export const contactInfo = {
  email: 'ishan161205@gmail.com',
  location: 'Chennai, Tamil Nadu, India',
  github: 'https://github.com/ishan3116',
  // TODO: replace with your real LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/in/your-linkedin-handle',
};

export const socialLinks = [
  {
    name: 'GitHub',
    href: contactInfo.github,
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    href: contactInfo.linkedin,
    icon: FaLinkedin,
  },
  {
    name: 'Email',
    href: `mailto:${contactInfo.email}`,
    icon: FaEnvelope,
  },
];
