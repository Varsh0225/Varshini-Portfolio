import React from "react";
import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { profileData } from "../profileData";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Ready for high-impact engineering roles">
      <div className="contact-panel">
        <p>
          Varshini brings biomedical domain knowledge, full-stack engineering ability, and AI/ML
          project experience to healthcare technology and modern software teams.
        </p>
        <div className="hero-actions">
          <a className="button primary" href={profileData.linkedinUrl} target="_blank" rel="noreferrer">
            <Linkedin size={18} aria-hidden="true" />
            Connect on LinkedIn
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button secondary" href="mailto:" aria-label="Email address">
            <Mail size={18} aria-hidden="true" />
            Varshini0225@gmail.com
          </a>
        </div>
      </div>
    </Section>
  );
}
