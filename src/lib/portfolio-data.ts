import restaurantScreenshot from "@/assets/restaurant-screenshot.webp.asset.json";
import taskImage from "@/assets/task-planning.webp.asset.json";
import ragImage from "@/assets/knowledge-library.webp.asset.json";
import chipcommScreenshot from "@/assets/chipcomm25-screenshot.webp.asset.json";

export const contact = {
  email: "vigneshg1512@gmail.com",
  whatsapp: "https://wa.me/918148318349",
  topmate: "https://topmate.io/vignesh_g46/",
  github: "https://github.com/vigneshrmkec27",
};

export const sections = ["Work", "Services", "Process", "About", "Experience", "Skills", "Contact"];

export const projects = [
  {
    title: "Restaurant Website",
    category: "WEB DESIGN & DEVELOPMENT",
    summary: "A responsive website for a restaurant, with menu, reservations, and location.",
    description:
      "A clean, fast restaurant site that makes the menu easy to scan and reservations easy to make, on any phone.",
    tags: ["HTML", "CSS", "JavaScript"],
    label: "Live site",
    url: "https://horizon-five-navy.vercel.app/",
    slug: "restaurant-website",
    image: restaurantScreenshot.url,
    imageAlt: "Casa Oliva restaurant website with its pasta photograph and reservation navigation",
    imageCaption: "Live website",
  },
  {
    title: "Task Management System",
    category: "BACKEND ENGINEERING",
    summary: "A secure backend for task management, built with Spring Boot.",
    description:
      "REST APIs with authentication, password hashing, priority-based tasks, and a CI/CD pipeline that deploys to AWS EC2.",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "AWS EC2", "GitHub Actions"],
    label: "View repository",
    url: "https://github.com/vigneshrmkec27/springboot-cicd",
    slug: "task-management-system",
    image: taskImage.url,
    imageAlt:
      "Illustrative photograph of a Kanban task board with tasks arranged by progress and priority",
    imageCaption: "Illustrative image · cottonbro studio / Pexels",
  },
  {
    title: "RAG-Hub",
    category: "AI & APPLICATION DEVELOPMENT",
    summary: "Document question answering with cited sources.",
    description:
      "Upload documents, ask questions, and get answers that point back to the exact passages they came from. Built on chunking, semantic search, and a vector store.",
    tags: ["Python", "LangChain", "Gemini 2.5 Flash", "ChromaDB"],
    label: "View repository",
    url: "https://github.com/vigneshrmkec27/RAG-Hub",
    slug: "rag-hub",
    image: ragImage.url,
    imageAlt:
      "Illustrative photograph of library shelves representing document retrieval and knowledge search",
    imageCaption: "Illustrative image · Metin Ozer / Unsplash",
  },
  {
    title: "ChipComm’25 Symposium Website",
    category: "EVENT WEBSITE",
    summary: "A responsive event website for a technical symposium.",
    description:
      "A multi-page event site with schedule navigation, a live countdown, and motion, built by a four-person team for 150+ participants.",
    tags: ["HTML", "CSS", "JavaScript"],
    label: "Live website",
    url: "https://chipcomm25.web.app/",
    slug: "chipcomm25",
    image: chipcommScreenshot.url,
    imageAlt: "ChipComm’25 symposium website with the college name, event branding, and navigation",
    imageCaption: "Live website",
  },
];

export const services = [
  [
    "Portfolio websites",
    "Personal sites for designers, developers, and freelancers. Clear structure, fast loading, and a layout that keeps your work in focus.",
  ],
  [
    "Business and brand websites",
    "Simple, professional sites for small businesses and independent brands, built to be found and easy to contact.",
  ],
  [
    "Web applications",
    "Responsive front ends and Java backends for tools that need to work every day, with clean APIs and tested deployments.",
  ],
  [
    "Reliable delivery",
    "Clear scope, a visible timeline, and code that is documented and deployable.",
  ],
];
export const processSteps = [
  ["Discover", "Goals, audience, and content. One clear brief."],
  ["Design", "Layout and typography, reviewed with you before any code."],
  ["Build", "Responsive development, tested on real devices."],
  ["Launch", "Deployment, handover, and a short guide to update your content."],
];
export const experience = [
  {
    date: "JAN 2026 — JUN 2026",
    role: "Campus Ambassador",
    company: "GeeksforGeeks",
    location: "Chennai, Remote",
    bullets: ["Promoted competitive programming and technical learning among students."],
  },
  {
    date: "DEC 2025 — MAR 2026",
    role: "Java Application Developer Intern",
    company: "Infosys Springboard",
    location: "Remote",
    bullets: [
      "Built a modular Task Management System backend with Java and Spring Boot.",
      "Implemented secure REST APIs for CRUD operations.",
      "Tested endpoints with Postman.",
    ],
  },
  {
    date: "JAN 2026 — AUG 2026",
    role: "Launchpad Trainee",
    company: "PwC",
    location: "",
    bullets: ["Professional development through the PwC Launchpad program."],
  },
  {
    date: "MAY 2025 — JUN 2025",
    role: "Internship Trainee",
    company: "Tube Investments of India Limited",
    location: "Tiruttani, Tamil Nadu, On-site",
    bullets: [
      "Analyzed SCADA systems and industrial sensor data.",
      "Studied PLC concepts, industrial sensors, and manufacturing process workflows.",
    ],
  },
  {
    date: "JUL 2024 — APR 2025",
    role: "Campus Ambassador",
    company: "E-Cell, IIT Bombay",
    location: "Remote",
    bullets: ["Promoted entrepreneurship and student engagement initiatives."],
  },
];
export const skillGroups = [
  ["Languages", ["Java", "Python", "SQL", "JavaScript"]],
  ["Backend", ["Spring Boot", "Spring Data JPA", "REST APIs", "MySQL"]],
  ["Cloud and DevOps", ["AWS EC2", "S3", "IAM", "VPC", "RDS", "Lambda", "GitHub Actions", "CI/CD"]],
  ["Frontend and design", ["HTML", "CSS", "JavaScript", "Responsive design", "UI layout"]],
  [
    "Core",
    ["Data Structures and Algorithms", "Object-Oriented Programming", "Computer Networking"],
  ],
  [
    "AI",
    ["Retrieval-Augmented Generation", "LangChain", "Gemini", "ChromaDB", "Prompt engineering"],
  ],
  ["Developer tools", ["Git", "GitHub", "Postman", "IntelliJ IDEA", "VS Code"]],
] as const;

export function formatIST(date: Date) {
  return (
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date) + " IST"
  );
}
