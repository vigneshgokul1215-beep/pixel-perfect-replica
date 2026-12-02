import { describe, expect, it } from "vitest";
import { nextSkillIndex, skillProjects } from "@/lib/project-skills";

describe("Project-linked skills", () => {
  it("shows the restaurant tools", () => {
    expect(skillProjects.find((p) => p.id === "restaurant")?.tools).toEqual([
      "HTML",
      "CSS",
      "JavaScript",
    ]);
  });
  it("shows the task management tools including Postman", () => {
    expect(skillProjects.find((p) => p.id === "tasks")?.tools).toEqual([
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "AWS EC2",
      "GitHub Actions",
      "Postman",
    ]);
  });
  it("shows the RAG-Hub tools including Gemini 2.5 Flash", () => {
    expect(skillProjects.find((p) => p.id === "rag")?.tools).toEqual([
      "Python",
      "LangChain",
      "Gemini 2.5 Flash",
      "ChromaDB",
    ]);
  });
  it("shows the symposium tools including Git", () => {
    expect(skillProjects.find((p) => p.id === "chipcomm")?.tools).toEqual([
      "HTML",
      "CSS",
      "JavaScript",
      "Git",
    ]);
  });
  it("keeps core skills separate from tools", () => {
    expect(skillProjects.find((p) => p.id === "core")?.tools).toEqual([
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Computer Networking",
      "REST APIs",
      "CI/CD",
      "Retrieval-Augmented Generation",
      "prompt engineering",
    ]);
  });
  it("moves between selections using arrow keys and wraps at either end", () => {
    expect(nextSkillIndex(0, "ArrowDown")).toBe(1);
    expect(nextSkillIndex(4, "ArrowDown")).toBe(0);
    expect(nextSkillIndex(0, "ArrowUp")).toBe(4);
    expect(nextSkillIndex(2, "Home")).toBe(0);
    expect(nextSkillIndex(2, "End")).toBe(4);
  });
});
