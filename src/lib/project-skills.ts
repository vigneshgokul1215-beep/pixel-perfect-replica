export const skillProjects = [
  { id: "restaurant", name: "Restaurant Website", tools: ["HTML", "CSS", "JavaScript"] },
  {
    id: "tasks",
    name: "Task Management System",
    tools: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "AWS EC2",
      "GitHub Actions",
      "Postman",
    ],
  },
  { id: "rag", name: "RAG-Hub", tools: ["Python", "LangChain", "Gemini 2.5 Flash", "ChromaDB"] },
  { id: "chipcomm", name: "ChipComm'25", tools: ["HTML", "CSS", "JavaScript", "Git"] },
  {
    id: "core",
    name: "Core Skills",
    tools: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Computer Networking",
      "REST APIs",
      "CI/CD",
      "Retrieval-Augmented Generation",
      "prompt engineering",
    ],
  },
] as const;

export function nextSkillIndex(current: number, key: string): number {
  if (key === "Home") return 0;
  if (key === "End") return skillProjects.length - 1;
  if (key === "ArrowDown" || key === "ArrowRight") return (current + 1) % skillProjects.length;
  if (key === "ArrowUp" || key === "ArrowLeft")
    return (current - 1 + skillProjects.length) % skillProjects.length;
  return current;
}
