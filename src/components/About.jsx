import React from "react";
import { Sparkles } from "lucide-react";
import { profileData } from "../profileData";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="Profile" title="Biomedical thinking. Full-stack execution.">
      <div className="about-grid">
        <p className="lead">{profileData.about}</p>
        <div className="strength-grid">
          {profileData.strengths.map((item) => (
            <div className="glass-tile" key={item}>
              <Sparkles size={18} aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
