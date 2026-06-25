import SplitHeading from "../components/SplitHeading";
import BlurText from "../components/BlurText";
import AnimatedContent from "../components/AnimatedContent";
import { FiCheck } from "react-icons/fi";
import "./About.css";

const STATS = [
  { value: "2", label: "Mos. Active Internship" },
  { value: "3+", label: "Frontend Technologies" },
  { value: "1", label: "Shipped Project" },
];

const FOCUS_AREAS = [
  "E-commerce storefronts that convert",
  "Beauty & lifestyle brand sites",
  "Restaurant & hospitality menus",
];

export default function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="container about__inner">
        <div className="about__intro">
          <p className="eyebrow">About</p>
          <SplitHeading
            text="Interfaces with a quiet"
            mode="word"
            className="about__heading"
          />
          <SplitHeading
            text="sense of craft"
            mode="word"
            className="about__heading"
            delay={0.08}
          />
        </div>

        <div className="about__body">
          <BlurText
            as="p"
            className="about__lead"
            text="I'm Afsheen Khan, a frontend developer and UI/UX designer building responsive, user‑friendly websites with a focus on e‑commerce, beauty, and restaurant platforms."
          />
          <BlurText
            as="p"
            className="about__para"
            delay={0.08}
            text="My work lives at the intersection of modern frontend technology — HTML, CSS, JavaScript, React — and considered design, crafting clean, accessible interfaces that balance functionality with visual polish."
          />
          <BlurText
            as="p"
            className="about__para"
            delay={0.14}
            text="Right now I'm building production frontends as part of my internship at DevelopersHub Corporation, while continuing to design and redesign sites for independent clients — always starting from how real people will actually use the page."
          />

          <AnimatedContent direction="up" delay={0.1}>
            <ul className="about__focus">
              {FOCUS_AREAS.map((item) => (
                <li key={item}>
                  <FiCheck size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </AnimatedContent>

          <AnimatedContent direction="up" delay={0.18}>
            <div className="about__stats">
              {STATS.map((s) => (
                <div className="about__stat" key={s.label}>
                  <span className="about__stat-value">{s.value}</span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
