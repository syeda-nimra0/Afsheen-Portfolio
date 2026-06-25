import { useRef, useEffect } from "react";
import gsap from "gsap";
import { FiArrowDownRight, FiInstagram, FiLinkedin } from "react-icons/fi";
import StarBorder from "../components/StarBorder";
import "./Hero.css";

const DESKTOP_VIDEO =
  "https://res.cloudinary.com/dpwla02b5/video/upload/v1782029163/Pakistani_designer_working_in_wo__202606211304_jioa96.mp4";
const MOBILE_VIDEO =
  "https://res.cloudinary.com/dpwla02b5/video/upload/v1782029164/Pakistani_designer_working_in_wo__202606211305_gua03h.mp4";

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      ".hero__eyebrow",
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    )
      .fromTo(
        ".hero__title-line",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, ease: "power4.out", stagger: 0.12 },
        "-=0.35"
      )
      .fromTo(
        ".hero__sub",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(
        ".hero__cta",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(
        ".hero__social a",
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.5, ease: "power3.out", stagger: 0.08 },
        "-=0.35"
      )
      .fromTo(
        ".hero__scroll",
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        "-=0.2"
      );

    gsap.to(".hero__video-mask", {
      opacity: 0,
      duration: 1.2,
      ease: "power2.out",
    });

    return () => tl.kill();
  }, []);

  return (
    <section className="hero" ref={rootRef} id="home">
      <div className="hero__video-wrap">
        <video
          className="hero__video hero__video--desktop"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={DESKTOP_VIDEO} type="video/mp4" />
        </video>
        <video
          className="hero__video hero__video--mobile"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={MOBILE_VIDEO} type="video/mp4" />
        </video>
        <div className="hero__video-mask" />
        <div className="hero__scrim" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow eyebrow">Frontend Developer · UI/UX Designer</p>

        <h1 className="hero__title">
          <span className="hero__title-line-wrap">
            <span className="hero__title-line">Afsheen</span>
          </span>
          <span className="hero__title-line-wrap">
            <span className="hero__title-line hero__title-line--italic">Khan</span>
          </span>
        </h1>

        <p className="hero__sub">
          Designing calm, considered interfaces for e‑commerce, beauty
          &amp; restaurant brands — where craft meets clarity.
        </p>

        <div className="hero__cta">
          <StarBorder as="a" href="#contact">
            Start a project <FiArrowDownRight size={15} />
          </StarBorder>
        </div>

        <div className="hero__social">
          <a href="https://www.instagram.com/afshe.dev10/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FiInstagram size={18} />
          </a>
          <a href="https://linkedin.com/in/afsheen-khan-b4b003408" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={18} />
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>
    </section>
  );
}
