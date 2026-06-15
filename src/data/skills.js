import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiReact,
  SiFastapi,
  SiFlask,
  SiScikitlearn,
  SiApachespark,
  SiMysql,
  SiFirebase,
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa6';

// Primary stack — shown as an icon grid
export const techStack = [
  { name: 'Python', Icon: SiPython },
  { name: 'C++', Icon: SiCplusplus },
  { name: 'Java', Icon: FaJava },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'React', Icon: SiReact },
  { name: 'FastAPI', Icon: SiFastapi },
  { name: 'Flask', Icon: SiFlask },
  { name: 'Scikit-learn', Icon: SiScikitlearn },
  { name: 'Apache Spark', Icon: SiApachespark },
  { name: 'AWS', Icon: FaAws },
  { name: 'MySQL', Icon: SiMysql },
  { name: 'Firebase', Icon: SiFirebase },
];

// Additional skills without a clean brand icon — shown as chips
export const extraSkills = [
  'Random Forest',
  'XGBoost',
  'SMOTE',
  'Spark MLlib',
  'C',
  'HTML',
  'CSS',
  'Git',
  'GitHub',
  'Supabase',
];
