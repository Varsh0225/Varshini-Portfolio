import React from "react";

const navItems = ["About", "Skills", "Experience", "Projects", "Education", "AI Video", "Contact"];

export function Navbar() {
  return (
    <header className="site-nav">
      <a className="brand" href="#top" aria-label="Varshini home">
        V
      </a>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}>
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}
