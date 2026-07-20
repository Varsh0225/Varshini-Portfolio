import React from "react";
import { ArrowUpRight, FileText, Linkedin, MapPin, Sparkles } from "lucide-react";
import { profileData } from "../profileData";
import { AiAvatarCard } from "./AiAvatarCard";

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="hero-content" data-reveal>
        <div className="status-pill">
          <Sparkles size={16} aria-hidden="true" />
          Full-Stack + AI portfolio for global tech roles
        </div>
        <h1>{profileData.name}</h1>
        <p className="role">{profileData.role}</p>
        <p className="tagline">{profileData.tagline}</p>
        <div className="hero-meta">
          <span>
            <MapPin size={16} aria-hidden="true" />
            {profileData.location}
          </span>
          <span>{profileData.goal}</span>
        </div>
        <div className="hero-actions">
          <a className="button primary" href="#experience">
            <FileText size={18} aria-hidden="true" />
            View Resume
          </a>
          <a className="button secondary" href={profileData.linkedinUrl} target="_blank" rel="noreferrer">
            <Linkedin size={18} aria-hidden="true" />
            LinkedIn
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div data-reveal>
        <AiAvatarCard compact />
      </div>
    </section>
  );
}
