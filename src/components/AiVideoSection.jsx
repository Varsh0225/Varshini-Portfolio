import React from "react";
import { Play } from "lucide-react";
import { profileData } from "../profileData";
import { AiAvatarCard } from "./AiAvatarCard";
import { Section } from "./Section";

export function AiVideoSection() {
  return (
    <Section id="ai-video" eyebrow="Video" title="AI introduction">
      <div className="video-section-grid">
        <AiAvatarCard />
        <article className="script-card">
          <div className="card-topline">
            <Play size={20} aria-hidden="true" />
            <h3>Exact video script</h3>
          </div>
          <p>{profileData.aiVideo.script}</p>
        </article>
      </div>
    </Section>
  );
}
