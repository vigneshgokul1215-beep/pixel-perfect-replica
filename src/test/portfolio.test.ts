import { describe, expect, it } from "vitest";
import { contact, formatIST, projects } from "@/lib/portfolio-data";

describe("Portfolio destinations and clock", () => {
  it("sends WhatsApp enquiries to the specified number", () => {
    expect(contact.whatsapp).toBe("https://wa.me/918148318349");
  });
  it("links the task management backend to its repository, not a live demo", () => {
    const project = projects.find((item) => item.slug === "task-management-system");
    expect(project?.url).toBe("https://github.com/vigneshrmkec27/springboot-cicd");
  });
  it("links RAG-Hub to its repository, not a live demo", () => {
    const project = projects.find((item) => item.slug === "rag-hub");
    expect(project?.url).toBe("https://github.com/vigneshrmkec27/RAG-Hub");
  });
  it("uses the Asia/Kolkata timezone for the live clock", () => {
    expect(formatIST(new Date("2026-12-02T10:16:00Z"))).toBe("15:46:00 IST");
  });
});
