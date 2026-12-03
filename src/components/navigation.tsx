"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

const items = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-30% 0px -60% 0px" });
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => { window.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); document.documentElement.classList.remove("menu-open"); };
  }, [open]);

  // Close first, then scroll: while the menu is open the page has overflow hidden,
  // so a plain anchor jump can be swallowed on mobile browsers.
  function go(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (!open) return;
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  }

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="shell nav-row">
        <a className="mark" href="#top" onClick={(e) => go(e, "top")} aria-label="Abdelrahman Elbendary, back to top">
          <span className="mark-pair" aria-hidden="true">
            <span className="mark-glyph">ae</span>
            <Image className="mark-avatar" src="/avatar.webp" alt="" width={160} height={160} preload />
          </span>
          <span className="mark-name">Abdelrahman Elbendary</span>
        </a>
        <nav id="main-nav" aria-label="Main">
          {items.map(({ id, label }, i) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={(e) => go(e, id)}>
              <span className="nav-num" aria-hidden="true">0{i + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="nav-social">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile (opens in a new tab)" title="LinkedIn"><Linkedin size={17} aria-hidden="true" /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile (opens in a new tab)" title="GitHub"><Github size={17} aria-hidden="true" /></a>
        </div>
        <a className="nav-cta" href="#contact">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav">
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="menu-lines" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
