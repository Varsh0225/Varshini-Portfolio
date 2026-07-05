import React from "react";
import { BriefcaseBusiness } from "lucide-react";
import { profileData } from "../profileData";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Healthcare, research, and medical technology">
      <div className="timeline">
        {profileData.experience.map((item) => (
          <article className="timeline-item" key={`${item.role}-${item.company}`}>
            <div className="timeline-marker">
              <BriefcaseBusiness size={18} aria-hidden="true" />
            </div>
            <div className="timeline-card">
              <p className="meta">{item.location}</p>
              <h3>{item.role}</h3>
              <p className="company">{item.company}</p>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
