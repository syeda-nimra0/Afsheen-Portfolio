import SplitHeading from "../components/SplitHeading";
import Masonry from "../components/Masonry";
import LogoLoop from "../components/LogoLoop";
import {
  FiCode,
  FiLayout,
  FiGitBranch,
  FiSmartphone,
} from "react-icons/fi";
import { SiHtml5, SiCss, SiJavascript, SiReact, SiGit, SiGithub, SiFigma, SiCanva } from "react-icons/si";
import "./Skills.css";

const SKILL_TILES = [
  { title: "HTML & CSS", note: "Semantic, accessible markup with precise, intentional styling.", icon: <FiCode /> },
  { title: "JavaScript", note: "Interactive, dynamic behavior across the page.", icon: <FiCode /> },
  { title: "React.js", note: "Component-driven interfaces built to scale.", icon: <FiCode /> },
  { title: "UI / UX Design", note: "Wireframes to polished, usable screens in Canva.", icon: <FiLayout /> },
  { title: "Figma", note: "Design handoff & prototyping.", icon: <SiFigma /> },
  { title: "Responsive Design", note: "One codebase, every screen size.", icon: <FiSmartphone /> },
  { title: "Git & GitHub", note: "Version control & collaborative workflows.", icon: <FiGitBranch /> },
];

const TOOLS = [
  { label: "HTML5", icon: <SiHtml5 /> },
  { label: "CSS3", icon: <SiCss /> },
  { label: "JavaScript", icon: <SiJavascript /> },
  { label: "React", icon: <SiReact /> },
  { label: "Git", icon: <SiGit /> },
  { label: "GitHub", icon: <SiGithub /> },
  { label: "Figma", icon: <SiFigma /> },
  { label: "Canva", icon: <SiCanva /> },
];

export default function Skills() {
  return (
    <section className="skills section-pad" id="skills">
      <div className="container">
        <p className="eyebrow">Skills</p>
        <SplitHeading text="Tools of the trade" mode="word" className="skills__heading" />

        <Masonry items={SKILL_TILES} />
      </div>

      <div className="skills__loop-wrap">
        <LogoLoop items={TOOLS} speed={26} />
      </div>
    </section>
  );
}
