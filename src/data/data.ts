export interface ProjectLinks {
  github?: string;
  live?: string;
  postman?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  metrics: string;
  links: ProjectLinks;
  bullets?: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const personalDetails = {
  name: "Ishwari Lamkhade",
  role: "Computer Engineering Student | Backend Developer | AI Learner & Data Enthusiastic ",
  location: "Pune, India",
  email: "lamkhadeishwari@gmail.com",
  phone: "+91 9699033480",
  linkedin: "https://www.linkedin.com/in/ishwari-lamkhade-51581931b",
  github: "https://github.com/Eshvari",
  resumeUrl: "/resume.pdf",
};

export const heroContent = {
  greeting: "Hi, I'm Ishwari Lamkhade ",
  tagline: "Diploma in Computer Engineering student passionate about backend development, APIs, databases, and AI technologies.",
  profilePhoto: "/profile.jpeg",
};

export const aboutBio = {
  text: "I am a Computer Engineering student with a strong foundation in programming and software development. I have hands-on experience working with languages and technologies such as C, C++, Java, and Python. Throughout my academic journey, I have studied core subjects including Data Structures & Algorithms, Database Management Systems (DBMS), Computer Networks, Operating Systems, Software Engineering & Testing, and Cyber Security. I also have a growing interest in Data Mining, Cloud Computing, and IoT & Robotics. Through my diploma and academic projects, I have developed the ability to build efficient and practical solutions, specifically in Backend Development (Django REST Framework) and Mobile Application Development (Android). I am continuously learning and exploring new technologies to enhance my skills and contribute to real-world applications.",
  highlights: []
};

export const skillsCategories = [
  {
    name: "Programming Languages",
    skills: [
      { name: "C", slug: "c", color: "A8B9CC" },
      { name: "C++", slug: "cplusplus", color: "00599c" },
      { name: "Java", slug: "java", color: "007396" },
      { name: "Python", slug: "python", color: "3776ab" },
    ]
  },
  {
    name: "Core Subjects / Concepts",
    skills: [
      { name: "Data Structures & Algorithms", slug: "", color: "" },
      { name: "Database Management Systems (DBMS)", slug: "mysql", color: "4479a1" },
      { name: "Computer Networks", slug: "", color: "" },
      { name: "Operating Systems", slug: "linux", color: "FCC624" },
      { name: "Software Engineering & Testing", slug: "", color: "" },
      { name: "Data Mining", slug: "", color: "" },
      { name: "Web Development Fundamentals", slug: "w3c", color: "005A9C" },
      { name: "Cloud Computing (Basics)", slug: "googlecloud", color: "4285F4" },
      { name: "Cyber Security", slug: "kalilinux", color: "557C94" },
      { name: "IoT & Robotics (Basics)", slug: "raspberrypi", color: "C51A4A" },
      { name: "Mobile App Development (Android)", slug: "android", color: "3DDC84" },
    ]
  },
  {
    name: "Frameworks & Tech",
    skills: [
      { name: "Django REST Framework", slug: "django", color: "092e20" },
      { name: "HTML", slug: "html5", color: "E34F26" },
      { name: "CSS", slug: "css3", color: "1572B6" },
    ]
  },
  {
    name: "Tools",
    skills: [
      { name: "Android Studio", slug: "androidstudio", color: "3DDC84" },
      { name: "MySQL / DBMS Tools", slug: "mysql", color: "4479a1" },
      { name: "Linux / Kali Linux", slug: "linux", color: "FCC624" },
      { name: "Git & GitHub", slug: "github", color: "181717" },
      { name: "VS Code", slug: "visualstudiocode", color: "007ACC" },
      { name: "Postman", slug: "postman", color: "ff6c37" },
    ]
  }
];

export const projects: Project[] = [
  {
    id: "aayurmitra",
    title: "Aayurmitra – Healthcare Android Application",
    description: "Built an Android healthcare application for managing health-related services. Features include elderly care tracking, pregnancy monitoring, and blood donation support with secure authentication.",
    tech: ["Java", "XML", "Firebase", "Android Studio"],
    metrics: "Healthcare Tech",
    links: { github: "https://github.com/Eshvari" },
    bullets: ["Elderly care tracking", "Pregnancy monitoring", "Secure authentication"]
  },
  {
    id: "cybernavy",
    title: "CyberNavy - Cyber Security Platform",
    description: "Created a web-based platform to monitor and prevent cyber threats and raise cybersecurity awareness. Focused on identifying threats, attacks, and ensuring data protection.",
    tech: ["HTML", "CSS", "JavaScript"],
    metrics: "Security Focus",
    links: { github: "https://github.com/Eshvari" },
    bullets: ["Threat identification", "Data protection", "Cybersecurity awareness"]
  }
];

export const experience = [
  {
    role: "Backend Intern | Software Engineer Trainee",
    company: "The Datatech Labs",
    period: "6 months",
    description: "During my internship as a Backend Intern, I actively contributed to research and development tasks, participated in technical sessions, and presented project outcomes. This experience strengthened my problem-solving abilities and deepened my understanding of backend systems. Alongside, I cultivated a strong interest in AI/ML and data analysis, with a clear goal of building a solid foundation in Artificial Intelligence and applying it to real-world solutions."
  },
  {
    role: "Diploma in Computer Engineering",
    company: "Government Polytechnic, Pune",
    period: "2023 - 2026",
    description: "A structured program aimed at enhancing overall personality and professional skills, including communication, teamwork, leadership, and presentation abilities. Engaged in group discussions, seminars, and interactive activities to build confidence, improve public speaking, and develop a professional attitude essential for career growth."
  },
  {
    role: "Higher Secondary Education",
    company: "Kukadi Valley Public School & Jr,College , Yedgaon",
    period: "2021 - 2023",
    description: "Completed Higher Secondary Education with strong academic dedication, securing 80.80% in the board examination. Built a solid foundation in analytical thinking, communication skills, and discipline while actively participating in academic and extracurricular activities."
  },
  {
    role: "Secondary Education",
    company: "Kukadi Valley Public School & Jr,College , Yedgaon",
    period: "2020 - 2021",
    description: "Actively participated in speech competitions, developed various hobbies, and took part in academic Olympiads, showcasing both communication and analytical skills. Achieved an outstanding score of 94.20% in the CBSE Class 10 Board Examination, reflecting strong academic performance and dedication."
  }
];

export const certifications = [
  {
    name: "Infosys Springboard Certification 1",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/achievements/achievement-1.jpeg",
  },
  {
    name: "Infosys Springboard Certification 2",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/achievements/achievement-2.jpeg",
  },
  {
    name: "Infosys Springboard Certification 4",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-4.jpeg",
  },
  {
    name: "Infosys Springboard Certification 5",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-5.jpeg",
  },
  {
    name: "Infosys Springboard Certification 6",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-6.jpeg",
  },
  {
    name: "Infosys Springboard Certification 7",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-7.jpeg",
  },
  {
    name: "Infosys Springboard Certification 8",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-8.jpeg",
  },
  {
    name: "Infosys Springboard Certification 9",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-9.jpeg",
  },
  {
    name: "Infosys Springboard Certification 10",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-10.jpeg",
  },
  {
    name: "Infosys Springboard Certification 11",
    issuer: "Infosys",
    link: "#",
    badge: "infosys",
    image: "/certifications/certificate-11.jpeg",
  },
];

export const achievements = [
  {
    title: "GRAMIN AI SUMMIT , AHILYANAGAR",
    metric: "Project Presentation ",
    image: "/certifications/certificate-1.jpeg",
    description: "Attended AI summit and showcases of our AI related projects .",
  },
  {
    title: "Gramin AI SUMMIT ",
    metric: "AI speakers",
    image: "/certifications/certificate-2.jpeg",
    description: "How AI will impact the rural areas too?.",
  },
  {
    title: "Recognized Ai speakers ",
    metric: "AI summit ",
    image: "/certifications/certificate-3.jpeg",
    description: "Impact of AI in rural areas, AI in agriculture, education , healthcare.",
  },
];

export const services: Service[] = [
  {
    title: "Portfolio Websites",
    description: "Premium, high-performance personal brand websites.",
    icon: "Layout"
  },
  {
    title: "Backend APIs",
    description: "Scalable REST APIs using Django and Python.",
    icon: "Database"
  },
  {
    title: "Data Dashboards",
    description: "Interactive BI dashboards with Power BI or Python.",
    icon: "BarChart"
  },
  {
    title: "AI Integrations",
    description: "Integrating OpenAI and ML models into your apps.",
    icon: "Cpu"
  }
];
