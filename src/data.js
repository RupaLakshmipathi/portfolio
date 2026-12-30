// Portfolio content transcribed from your uploaded resume.
// Replace the social URLs and add your real photo, resume and certificate files.
export const profile = {
  name: "Lakshmipathi Rupa Sri",
  role: "Computer Science & Engineering Student | Aspiring Software Developer",
  location: "Andhra Pradesh, India",
  phone: "+91-6303956436",
  email: "lakshmipathirupasri@gmail.com",
  github: "https://github.com/RupaLakshmipathi",
  linkedin: "https://www.linkedin.com/in/lakshmipathi-rupa-sri-6784a2333", // Replace with your exact LinkedIn profile URL.
  leetcode: "https://leetcode.com/u/Rupa_2401/", // Resume identifies profile as “RupaSri”; replace with exact profile URL.
  photo: "/profile.jpg",
  resume: "/Rupa-Sri-Resume.pdf",
  summary: "Computer Science and Engineering student at Vishnu Institute of Technology with a 9.67/10 CGPA. Interested in software development and machine learning, with experience contributing to responsive React website features, business analysis, and technical documentation during a remote internship."
};

export const skills = [
  { title: "Programming languages", items: ["Java", "Python", "C", "JavaScript", "SQL"] },
  { title: "Computer science", items: ["Data Structures", "Algorithms", "Object-Oriented Programming", "Operating Systems", "DBMS", "Computer Networks", "Software Engineering"] },
  { title: "Web technologies", items: ["HTML", "CSS", "Flask", "React"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code"] },
  { title: "Machine learning", items: ["Classification", "Regression", "Decision Trees", "Logistic Regression", "NLP"] }
];

export const experience = {
  role: "Business & Operations Services Intern",
  company: "RADiiX INFINITEii",
  type: "Remote",
  period: "Jul 2026 – Sep 2026",
  bullets: [
    "Conducted market research and business analysis to identify industry trends, customer requirements, and potential business opportunities.",
    "Contributed to the company website using React, developing and improving responsive UI components and website features.",
    "Analyzed business requirements and assisted with technical documentation, presentations, and project reports for internal stakeholders.",
    "Maintained daily activity reports and weekly progress updates while working in an Agile, remote team environment."
  ]
};

export const projects = [
  {
    number: "01",
    name: "Civic Connect",
    subtitle: "AI-Powered Civic Issue Reporting Platform",
    description: "A full-stack civic issue reporting system that enables users to submit, track, and manage complaints. Includes an NLP module to classify complaints and automatically prioritize issue severity, alongside JWT-based authentication.",
    stack: ["HTML", "CSS", "JavaScript", "Flask", "PostgreSQL", "NLP"],
    github: "", demo: "", visual: "from-violet-500/25 via-purple-500/10 to-fuchsia-500/5"
  },
  {
    number: "02",
    name: "SakhiSell",
    subtitle: "Marketplace Platform",
    description: "A marketplace platform supporting products, services, and skill-based learning. Built backend services using Django with modular software design and secure authentication and authorization.",
    stack: ["Django", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    github: "", demo: "", visual: "from-rose-500/20 via-pink-500/10 to-orange-500/5"
  },
  {
    number: "03",
    name: "CardGuard",
    subtitle: "Credit Card Fraud Detection",
    description: "An end-to-end machine learning pipeline for credit card fraud detection, including data preprocessing, feature engineering, class-imbalance handling, and deployment of the trained model using Flask.",
    stack: ["Python", "Pandas", "NumPy", "Flask", "Logistic Regression"],
    github: "", demo: "", visual: "from-cyan-500/20 via-blue-500/10 to-indigo-500/5"
  }
];

export const education = {
  institute: "Vishnu Institute of Technology, Bhimavaram",
  degree: "Bachelor of Technology",
  branch: "Computer Science and Engineering",
  period: "2024 – 2028",
  cgpa: "9.67 / 10"
};

export const certifications = [
  "RADiiX INFINITEii — Certificate of Completion and Letter of Recommendation",
  "Salesforce — Agentforce Specialist",
  "Infosys Springboard — Prompt Engineering",
  "Infosys Springboard — Python Foundation"
];