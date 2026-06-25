import SplitHeading from "../components/SplitHeading";
import AnimatedContent from "../components/AnimatedContent";
import PixelTransition from "../components/PixelTransition";
import StarBorder from "../components/StarBorder";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import "./Work.css";

const THUMBNAIL =
  "https://res.cloudinary.com/dpwla02b5/image/upload/v1782030157/ChatGPT_Image_Jun_21_2026_01_21_01_PM_p4tlj5.png";

export default function Work() {
  return (
    <section className="work section-pad" id="work">
      <div className="container">
        <div className="work__header">
          <div className="work__heading-wrap">
            <p className="eyebrow">Selected Work</p>
            <SplitHeading text="A first project, built with care" mode="word" className="work__heading" />
          </div>
          <p className="work__intro-note">
            More case studies are on the way — this is where they'll live.
          </p>
        </div>

        <AnimatedContent direction="up" className="work__feature">
          <div className="work__media">
            <PixelTransition
              front={<img src={THUMBNAIL} alt="Todo List project preview" loading="lazy" />}
              back={
                <div className="work__media-back">
                  <span>View project</span>
                </div>
              }
            />
          </div>

          <div className="work__details">
            <span className="work__index">01</span>
            <h3 className="work__title">Todo List</h3>
            <p className="work__desc">
              A clean, functional task manager focused on fast input and clear
              visual hierarchy — built from the ground up with React.
            </p>

            <ul className="work__stack">
              <li>React</li>
              <li>JavaScript</li>
              <li>CSS</li>
            </ul>

            <div className="work__links">
              <a
                className="work__link"
                href="https://todo-list-afshedev10.netlify.app"
                target="_blank"
                rel="noreferrer"
              >
                <StarBorder as="span">
                  Live demo <FiArrowUpRight size={14} />
                </StarBorder>
              </a>
              <a
                className="work__link work__link--ghost"
                href="https://github.com/afshedev10-AK/Todo-list-"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub size={15} /> Source code
              </a>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
