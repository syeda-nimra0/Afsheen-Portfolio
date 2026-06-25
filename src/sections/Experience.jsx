import SplitHeading from "../components/SplitHeading";
import SpotlightCard from "../components/SpotlightCard";
import AnimatedContent from "../components/AnimatedContent";
import { FiGithub, FiMapPin } from "react-icons/fi";
import "./Experience.css";

const SKILLS = ["React.js", "Front-End Development", "Figma", "Redesigning", "User Interface Design"];

export default function Experience() {
  return (
    <section className="experience section-pad" id="experience">
      <div className="container">
        <p className="eyebrow">Experience</p>
        <SplitHeading text="Where the work happens" mode="word" className="experience__heading" />

        <AnimatedContent direction="up" delay={0.1}>
          <SpotlightCard className="experience__card">
            <div className="experience__card-top">
              <div className="experience__role-wrap">
                <h3 className="experience__role">Frontend Developer</h3>
                <p className="experience__company">DevelopersHub Corporation © — Internship</p>
              </div>
              <div className="experience__meta">
                <span className="experience__date">May 2026 — Present · 2 mos</span>
                <span className="experience__location">
                  <FiMapPin size={13} /> Remote
                </span>
              </div>
            </div>

            <p className="experience__desc">
              Working on frontend web development projects using HTML, CSS, JavaScript
              and React — building and redesigning interfaces sourced through LinkedIn.
            </p>

            <div className="experience__tags">
              {SKILLS.map((s) => (
                <span className="experience__tag" key={s}>
                  {s}
                </span>
              ))}
            </div>

            <a
              className="experience__link"
              href="https://github.com/afshedev10-AK"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub size={15} /> View GitHub
            </a>
          </SpotlightCard>
        </AnimatedContent>
      </div>
    </section>
  );
}
