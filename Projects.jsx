import React from "react";
import { profileData } from "../profileData";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="AI and full-stack proof of work">
      <div className="project-grid">
        {profileData.projects.map((project) => (
          <article className="project-card" key={project.name}>
            <p className="meta">{project.type}</p>
            <h3>{project.name}</h3>
            <ul>
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="chip-grid compact">
              {project.stack.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
