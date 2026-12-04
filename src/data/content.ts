export const profile = {
  name: "Keziah J",
  logo: "KEZIAH.",
  email: "jkeziah80@gmail.com",
  phone: "8122589947",
  phoneHref: "tel:+918122589947",
  location: "Thoothukudi, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/james-keziah-758962388",
  resume: "/resume.pdf",
} as const

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const

export const skills = [
  { name: "C Programming", kind: "Programming language" },
  { name: "Python", kind: "Programming language" },
  { name: "Java", kind: "Programming language" },
  { name: "SQL", kind: "Database language" },
  { name: "Canva", kind: "Design tool" },
] as const

export const experience = {
  role: "Python Intern",
  organization: "InternPe",
  duration: "25 May 2026 – 8 June 2026",
  responsibilities: [
    "Completed an online internship in Python programming.",
    "Developed a Digital Clock using Tkinter.",
    "Created a Tic-Tac-Toe game using Python.",
  ],
} as const

export const projects = [
  {
    name: "Digital Clock Using Python",
    description: "Developed a digital clock application using Python and Tkinter.",
    technologies: ["Python", "Tkinter"],
  },
  {
    name: "Tic-Tac-Toe Game",
    description: "Created a Tic-Tac-Toe game using Python.",
    technologies: ["Python"],
  },
  {
    name: "IoT-Based Irrigation Technology",
    description:
      "Participated in a team project based on IoT-enabled irrigation technology. Received a participation certificate at an International Conference.",
    technologies: ["Internet of Things (IoT)"],
  },
] as const

export const certifications = [
  { issuer: "NPTEL", name: "The Joy of Computing using Python" },
  { issuer: "NPTEL", name: "Programming in Java" },
  { issuer: "Infosys Springboard", name: "TechA Testing Fundamentals Certification" },
  { issuer: "Oracle", name: "Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1" },
  { issuer: "CII (HP)", name: "Foundational Course on Applied Machine Learning and AI" },
] as const

export const education = [
  {
    qualification: "B.Tech – Information Technology",
    institution: "Panimalar Engineering College",
    duration: "2025–2029",
    status: "Currently Pursuing 2nd Year",
    resultLabel: "First Year CGPA",
    result: "9.21",
    current: true,
  },
  {
    qualification: "Higher Secondary Certificate (HSC)",
    institution: "Holy Cross Anglo Indian Higher Secondary School",
    duration: "2025",
    status: "Tamil Nadu State Board",
    resultLabel: "Percentage",
    result: "69.67%",
    current: false,
  },
  {
    qualification: "Secondary School Leaving Certificate (SSLC)",
    institution: "Holy Cross Anglo Indian Higher Secondary School",
    duration: "2023",
    status: "Tamil Nadu State Board",
    resultLabel: "Percentage",
    result: "81%",
    current: false,
  },
] as const
