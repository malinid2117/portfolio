import {
  FaPython, FaHtml5, FaCss3Alt
} from 'react-icons/fa';

export const personalInfo = {
  name: "Deshiyamalini D",
  title: "Full-Stack Developer",
  greeting: "Hello, I'm",
  roles: [
    "Full-Stack Developer",
    "CS Engineering Student",
    "Tech Enthusiast"
  ],
  description: "Second Year Computer Science Engineering student with a passion for Full-Stack Development. Eager to learn new technologies and improve my programming skills.",
  email: "deshiyamalini@email.com",
  location: "India",
  socials: {
    github: "https://github.com"
  }
};

export const aboutData = {
  bio: `I am a Second Year Computer Science Engineering student with interest in Full Stack Development. I am eager to learn new technologies and improve my programming skills.

I enjoy building web applications and exploring how technology can solve real-world problems. My journey in tech is driven by curiosity and a desire to create meaningful digital experiences.`,
  stats: [
    { number: "2nd", label: "Year CSE Student" },
    { number: "3+", label: "Skills Learned" },
    { number: "1+", label: "Projects Built" }
  ]
};

export const skillsData = [
  {
    category: "All",
    skills: [
      { name: "Python", icon: FaPython, level: 80, color: "#3776AB" },
      { name: "HTML5", icon: FaHtml5, level: 85, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, level: 80, color: "#1572B6" }
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Analyzing Salary Patterns with Power BI",
    description: "A data analytics project using Microsoft Power BI to visualize and analyze salary patterns across different roles, industries, and regions. Features interactive dashboards with insightful charts and trend analysis.",
    image: "",
    category: "Data Analytics",
    tags: ["Power BI", "Data Analytics", "Visualization"],
    github: "https://github.com",
    demo: "",
    featured: true
  }
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" }
];
