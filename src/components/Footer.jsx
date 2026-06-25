import { FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="footer__mark">
          Afsheen<span className="footer__mark-dot">.</span>
        </a>

        <nav className="footer__links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer__social">
          <a href="mailto:afshe.dev10@gmail.com" aria-label="Email">
            <FiMail size={16} />
          </a>
          <a href="https://www.instagram.com/afshe.dev10/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FiInstagram size={16} />
          </a>
          <a href="https://linkedin.com/in/afsheen-khan-b4b003408" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={16} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Afsheen Khan. All rights reserved.</span>
        <span>Designed &amp; built with care.</span>
      </div>
    </footer>
  );
}
