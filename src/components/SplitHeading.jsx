import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitHeading
 * Splits a heading into words (default) or characters and reveals them
 * with a staggered rise + blur-clear as the section enters the viewport.
 * Mirrors GSAP SplitText behavior without requiring the paid plugin.
 *
 * props:
 *  - text: string to render & animate
 *  - as: tag name, default "h2"
 *  - mode: "word" | "char"
 *  - className: extra classes for the wrapper
 *  - delay: stagger start delay (s)
 */
export default function SplitHeading({
  text,
  as: Tag = "h2",
  mode = "word",
  className = "",
  delay = 0,
}) {
  const ref = useRef(null);

  const units = mode === "char" ? Array.from(text) : text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll(".split-unit");

    const tween = gsap.fromTo(
      targets,
      { yPercent: 115, opacity: 0, filter: "blur(8px)" },
      {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: mode === "char" ? 0.022 : 0.07,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger && tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [text, mode, delay]);

  const renderUnits = () => {
    if (mode === "char") {
      return units.map((unit, i) =>
        unit === " " ? (
          <span key={i} className="split-space">
            {" "}
          </span>
        ) : (
          <span className="split-unit-wrap" key={i}>
            <span className="split-unit">{unit}</span>
          </span>
        )
      );
    }

    // word mode: interleave word-wrappers with real breakable spaces
    const wordEls = units.map((unit, i) => (
      <span className="split-unit-wrap" key={i}>
        <span className="split-unit">{unit}</span>
      </span>
    ));

    return wordEls.reduce((acc, el, i) => {
      if (i > 0) {
        acc.push(
          <span key={`space-${i}`} className="split-space">
            {" "}
          </span>
        );
      }
      acc.push(el);
      return acc;
    }, []);
  };

  return (
    <Tag ref={ref} className={`split-heading ${className}`}>
      {renderUnits()}
    </Tag>
  );
}
