import SplitHeading from "../components/SplitHeading";
import StarBorder from "../components/StarBorder";
import { FiArrowDownRight } from "react-icons/fi";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta section-pad">
      <div className="container cta__inner">
        <SplitHeading
          text="Have a brand worth designing for?"
          mode="char"
          className="cta__heading"
        />
        <div className="cta__action">
          <StarBorder as="a" href="#contact">
            Get in touch <FiArrowDownRight size={15} />
          </StarBorder>
        </div>
      </div>
    </section>
  );
}
