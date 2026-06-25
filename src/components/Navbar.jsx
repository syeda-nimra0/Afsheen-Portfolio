import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import StarBorder from "../components/StarBorder";
import "./Navbar.css";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const mobileMenu = (
    <div className={`navbar__mobile ${open ? "is-open" : ""}`}>
      <button
        className="navbar__mobile-close"
        onClick={() => setOpen(false)}
        aria-label="Close menu"
      >
        <FiX size={22} />
      </button>

      {LINKS.map((l) => (
        <a key={l.href} href={l.href} className="navbar__mobile-link" onClick={() => setOpen(false)}>
          {l.label}
        </a>
      ))}
      <a href="#contact" className="navbar__mobile-link navbar__mobile-link--cta" onClick={() => setOpen(false)}>
        Let's talk
      </a>
    </div>
  );

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="container navbar__inner">
          <a href="#home" className="navbar__mark">
            Afsheen<span className="navbar__mark-dot">.</span>
          </a>

          <nav className="navbar__links navbar__links--desktop">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="navbar__link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="navbar__cta navbar__cta--desktop">
            <StarBorder as="a" href="#contact">
              Let's talk
            </StarBorder>
          </div>

          <button
            className={`navbar__burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {createPortal(mobileMenu, document.body)}
    </>
  );
}
