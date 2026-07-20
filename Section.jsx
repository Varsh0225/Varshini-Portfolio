import React from "react";

export function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section" data-reveal>
      <div className="section-heading">
        <p>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
