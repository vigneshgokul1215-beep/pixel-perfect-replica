import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  siOpenjdk,
  siSpringboot,
  siMysql,
  siGithubactions,
  siHtml5,
  siCss,
  siJavascript,
  siGit,
  siPostman,
  siPython,
  siLangchain,
  siGooglegemini,
} from "simple-icons";
import { Button } from "@/components/ui/button";
import { legacyToolLogos } from "@/lib/legacy-tool-logos";
import { nextSkillIndex, skillProjects } from "@/lib/project-skills";

const logos: Record<string, { path: string }> = {
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  MySQL: siMysql,
  "AWS EC2": legacyToolLogos.aws,
  "GitHub Actions": siGithubactions,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  Git: siGit,
  Postman: siPostman,
  Python: siPython,
  LangChain: siLangchain,
  "Gemini 2.5 Flash": siGooglegemini,
};

export function SkillExplorer() {
  const [selected, setSelected] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = useReducedMotion();
  const project = skillProjects[selected];
  if (!project) return null;

  return (
    <div className="skill-explorer">
      <div
        role="tablist"
        aria-label="Skills by project"
        aria-orientation="vertical"
        className="skill-project-list"
      >
        {skillProjects.map((item, index) => (
          <Button
            key={item.id}
            variant="skillTab"
            ref={(el) => {
              buttons.current[index] = el;
            }}
            role="tab"
            id={`skill-tab-${item.id}`}
            aria-controls={`skill-panel-${item.id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              if (
                !["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(
                  event.key,
                )
              )
                return;
              event.preventDefault();
              const next = nextSkillIndex(index, event.key);
              setSelected(next);
              buttons.current[next]?.focus();
            }}
          >
            <span>{item.name}</span>
            <ArrowUpRight aria-hidden="true" />
          </Button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`skill-panel-${project.id}`}
        aria-labelledby={`skill-tab-${project.id}`}
        tabIndex={0}
        className="skill-panel"
      >
        <div className="skill-panel-heading">
          <h3>{project.name}</h3>
          <span className="mono muted">
            {project.tools.length} {project.id === "core" ? "skills" : "tools"}
          </span>
        </div>
        {project.id === "core" ? (
          <motion.ul
            key={project.id}
            className="core-skill-list mono"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {project.tools.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </motion.ul>
        ) : (
          <div key={project.id} className="skill-tool-grid">
            {project.tools.map((tool, index) => {
              const logo = logos[tool];
              return (
                <motion.div
                  key={tool}
                  className={`skill-tool ${logo ? "" : "text-tool"}`}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: reduced ? 0 : index * 0.04 }}
                >
                  {logo && (
                    <svg viewBox="0 0 24 24" role="img" aria-label={`${tool} logo`}>
                      <path d={logo.path} />
                    </svg>
                  )}
                  <span>{tool}</span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
