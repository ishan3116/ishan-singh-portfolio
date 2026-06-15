export const projectFilters = ['All', 'ML', 'Full Stack', 'Research'];

export const projects = [
  {
    id: 'bank-fraud-detection',
    title: 'Bank Fraud Detection System',
    category: 'Machine Learning · Big Data',
    blurb:
      'Scalable ML pipeline that flags suspicious banking transactions over big-data infrastructure.',
    description:
      'A scalable fraud detection system that identifies suspicious banking transactions using machine learning and big-data analytics. Built on Apache Spark for distributed processing, it applies SMOTE to handle highly imbalanced financial datasets and benchmarks Random Forest against XGBoost. Detection quality was validated with precision, recall, F1-score, and AUC-ROC metrics. This work was published at an International Conference.',
    tech: ['Apache Spark', 'Spark MLlib', 'Python', 'Random Forest', 'XGBoost', 'SMOTE'],
    tags: ['ML', 'Research'],
    github: 'https://github.com/ishan3116/Bank-Fraud-Detection-Spark',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.45), rgba(34,211,238,0.25))',
    featured: true,
  },
  {
    id: 'skyly',
    title: 'SkyLy — Smart Cloud-Based Application',
    category: 'Full Stack · Cloud',
    blurb: 'Cloud-native app focused on efficient data handling and seamless user interaction.',
    description:
      'A cloud-based application focused on efficient data handling and smooth user interaction. I implemented the backend logic with FastAPI and integrated cloud services to make the system scalable and reliable, with ML-driven features layered on top of a responsive frontend.',
    tech: ['Python', 'FastAPI', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    tags: ['Full Stack', 'ML'],
    github: 'https://github.com/Syedd18/SkyLy',
    gradient: 'linear-gradient(135deg, rgba(34,211,238,0.4), rgba(59,130,246,0.3))',
    featured: false,
  },
  {
    id: 'student-monitoring',
    title: 'Student Monitoring System',
    category: 'Full Stack · React',
    blurb: 'Real-time web app for tracking student performance and attendance.',
    description:
      'A web application for tracking and monitoring student performance and attendance, backed by a real-time database. Built with React and Firebase for live updates, styled with Tailwind CSS, with Python services supporting the data layer.',
    tech: ['React.js', 'Firebase', 'Tailwind CSS', 'Python'],
    tags: ['Full Stack'],
    github: 'https://github.com/ishan3116/Student-Monitoring-System',
    gradient: 'linear-gradient(135deg, rgba(192,132,252,0.4), rgba(236,72,153,0.25))',
    featured: false,
  },
];
