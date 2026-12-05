"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["Expertise", "/#capabilities"],
  ["Selected work", "/#impact"],
  ["Experience", "/#experience"],
  ["Community", "/#community"],
  ["Speaking", "/speaking/"],
  ["Writing", "/#writing"],
  ["Résumé", "/recruiter/"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [current, setCurrent] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    function updateCurrent() {
      setCurrent(window.location.pathname + window.location.hash);
    }
    updateCurrent();
    window.addEventListener("hashchange", updateCurrent);
    return () => window.removeEventListener("hashchange", updateCurrent);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function toggleTheme() {
    const next = !dark;
    const theme = next ? "dark" : "light";
    setDark(next);
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme-v2", theme);
    } catch {
      // The page can still change theme when storage is unavailable.
    }
  }

  return (
    <header className="site-header">
      <div className="section-shell nav-shell">
        <a className="brand" href="/" aria-label="Aditya Shah, home">AS<span>.</span></a>
        <button ref={menuButton} className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="main-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} className={href === "/recruiter/" ? "recruiter-link" : undefined} aria-current={href === current ? (href.includes("#") ? "location" : "page") : undefined} onClick={() => setMenuOpen(false)}>
              {label}{href === "/recruiter/" && <span aria-hidden="true">↗</span>}
            </a>
          ))}
        </nav>
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label={`Use ${dark ? "light" : "dark"} theme`}>
          <span aria-hidden="true">{dark ? "◐" : "◑"}</span>
        </button>
      </div>
    </header>
  );
}
