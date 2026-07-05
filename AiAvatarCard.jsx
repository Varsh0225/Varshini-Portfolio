import React from "react";
import { Video } from "lucide-react";
import { profileData } from "../profileData";

export function AiAvatarCard({ compact = false }) {
  return (
    <article className={`ai-card ${compact ? "compact-ai" : ""}`}>
      <div className="ai-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
        <div className="avatar-core">V</div>
      </div>
      <div className="ai-card-copy">
        <p className="eyebrow">AI intro video</p>
        <h3>Animated avatar preview</h3>
        <p>{profileData.aiVideo.script}</p>
        <button className="button ghost" type="button">
          <Video size={18} aria-hidden="true" />
          Generate AI Intro Video
        </button>
      </div>
    </article>
  );
}
