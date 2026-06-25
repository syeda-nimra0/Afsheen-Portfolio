import SplitHeading from "../components/SplitHeading";
import AnimatedContent from "../components/AnimatedContent";
import { FiBook, FiBriefcase } from "react-icons/fi";
import "./Timeline.css";

// Listed in chronological order: earliest education first, current role last
const ORDERED = [
  {
    type: "education",
    period: "2023",
    title: "High School",
    org: "Khyber Pakhtunkhwa Board",
    status: "Completed",
  },
  {
    type: "education",
    period: "2025",
    title: "B.A & M.A, Political Science",
    org: "University of Science & Technology",
    status: "Completed",
  },
  {
    type: "work",
    period: "2026 — Present",
    title: "Frontend Developer, Internship",
    org: "DevelopersHub Corporation ©",
    status: "Ongoing",
  },
];

export default function Timeline() {
  return (
    <section className="timeline section-pad" id="timeline">
      <div className="container">
        <p className="eyebrow">Education &amp; Work Timeline</p>
        <SplitHeading text="A path, step by step" mode="word" className="timeline__heading" />

        <div className="timeline__track">
          <div className="timeline__rail" aria-hidden="true" />
          {ORDERED.map((item, i) => (
            <AnimatedContent
              key={item.title}
              direction="up"
              delay={i * 0.08}
              className="timeline__row"
            >
              <div className="timeline__node">
                {item.type === "education" ? <FiBook size={14} /> : <FiBriefcase size={14} />}
              </div>
              <div className="timeline__content">
                <div className="timeline__top-row">
                  <span className="timeline__period">{item.period}</span>
                  <span
                    className={`timeline__status ${
                      item.status === "Ongoing" ? "timeline__status--ongoing" : ""
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__org">{item.org}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
