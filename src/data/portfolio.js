import mediRouteImage from "../assets/mediRoute_project_image.jpeg";
import sportSenseImage from "../assets/SportSense_ project_image.png";

export const profile = {
  name: "Anish Das",
  role: "Full-Stack Java Developer",
  shortRole: "Java & React Developer",
  location: "Bengaluru, Karnataka, India",
  intro: "I build practical, scalable applications across Java, Spring Boot and React, with a strong interest in turning real-world problems into thoughtful digital products.",
  about: "MCA graduate with hands-on experience building full-stack products using Java, Spring Boot, React.js and MySQL. My work combines clean backend architecture, responsive interfaces and machine learning, supported by a practical approach to problem-solving and continuous learning.",
  email: "anishdas768@gmail.com",
  phone: "+91 7407208130",
  links: [
    { label: "GitHub", url: "https://github.com/anishdas23" },
    { label: "LinkedIn", url: "https://linkedin.com/in/anish-das-8130myprofile/" },
  ],
};

export const navItems = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const skillGroups = [
  { label: "Languages", items: ["Java", "JavaScript", "Python", "SQL"] },
  { label: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "REST APIs"] },
  { label: "Frontend", items: ["React.js", "HTML5", "CSS3"] },
  { label: "Data & Tools", items: ["MySQL", "Git", "GitHub", "Postman", "VS Code", "IntelliJ IDEA"] },
];

export const skills = skillGroups.flatMap((group) => group.items);

export const projects = [
  {
    number: "01",
    title: "MediRoute",
    subtitle: "AI Disease Prediction & Hospital Management",
    description: "A healthcare platform that predicts possible diseases from symptoms, recommends suitable specialists and brings patient appointments into one workflow.",
    tags: ["React.js", "Spring Boot", "MySQL", "Python", "ML"],
    highlights: ["Symptom-based prediction", "Specialist recommendations", "Appointment management"],
    image: mediRouteImage,
    url: "https://github.com/anishdas23",
  },
  {
    number: "02",
    title: "SportSense",
    subtitle: "Sports Prediction Application",
    description: "A machine learning application that analyzes historical sports data and presents match predictions through a React interface.",
    tags: ["React.js", "Flask", "REST APIs", "Random Forest"],
    highlights: ["7071 records processed", "~85% prediction accuracy", "Flask REST integration"],
    image: sportSenseImage,
    url: "https://github.com/anishdas23/SportSense",
  },
];

export const experience = [
  {
    role: "Phone Banking Officer",
    company: "Cogent E-Services Limited",
    detail: "Deputed at Axis Bank",
    date: "Oct 2026 - Present",
    location: "Bengaluru, India",
    points: [
      "Handle customer queries for accounts, digital banking, transactions and service requests.",
      "Use CRM systems to verify information and resolve issues accurately.",
      "Follow strict banking security and data confidentiality procedures.",
    ],
  },
];

export const education = [
  { degree: "Master of Computer Applications", institute: "MAKAUT, West Bengal", date: "2024 - 2026", score: "CGPA 8.44 / 10" },
  { degree: "Bachelor of Computer Applications", institute: "MAKAUT, West Bengal", date: "2021 - 2024", score: "CGPA 9.10 / 10" },
];

export const achievements = [
  { label: "Digital Forensics Certification", detail: "SWAYAM - 86% - June 2026" },
  { label: "JECA 2024", detail: "454 General Merit Rank" },
];