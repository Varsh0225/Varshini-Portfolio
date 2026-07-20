import React from "react";
import { BrainCircuit, Code2, Database, Github, Layers3, Sparkles } from "lucide-react";
import { profileData } from "../profileData";
import { Section } from "./Section";

const iconMap = {
  Frontend: Code2,
  Backend: Layers3,
  Database,
  Programming: Code2,
  "AI/ML": BrainCircuit,
  Tools: Github,
};

export function Skills() {
  return (
    <Section id="skills" eyebrow="Capability" title="Technical skill system">
      <div className="skill-grid">
        {profileData.skillGroups.map((group) => {
          const Icon = iconMap[group.title] || Sparkles;
          return (
            <article className="skill-card" key={group.title}>
              <div className="card-topline">
                <Icon size={20} aria-hidden="true" />
                <h3>{group.title}</h3>
              </div>
              <div className="chip-grid">
                {group.skills.map((skill) => (
                  <span className="chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
