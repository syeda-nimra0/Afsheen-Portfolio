import { motion } from "framer-motion";

/**
 * BlurText
 * Word-level blur+fade+rise reveal for paragraphs and lead text.
 * Built on Framer Motion's viewport-triggered variants (React Bits style).
 */
export default function BlurText({ text, className = "", delay = 0, as: Tag = "p" }) {
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.045, delayChildren: delay },
    },
  };

  const word = {
    hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.16, 0.84, 0.44, 1] },
    },
  };

  const MotionTag = motion[Tag] || motion.p;

  return (
    <MotionTag
      className={`blur-text ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {words.map((w, i) => (
        <motion.span className="blur-word" variants={word} key={i}>
          {w}
        </motion.span>
      )).reduce((acc, el, i) => {
        if (i > 0) acc.push(" ");
        acc.push(el);
        return acc;
      }, [])}
    </MotionTag>
  );
}
