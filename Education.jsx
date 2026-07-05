import React from "react";
import { GraduationCap } from "lucide-react";
import { profileData } from "../profileData";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Engineering foundation + software training">
      <div className="education-grid">
        {profileData.education.map((item) => (
          <article className="education-card" key={item.title}>
            <GraduationCap size={22} aria-hidden="true" />
            <div>
              <p className="meta">{item.school}</p>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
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
