import { motion } from "framer-motion";

/**
 * AnimatedContent
 * Generic scroll-triggered wrapper: fade + directional slide + slight scale.
 * Use to wrap cards, images, and content blocks throughout the site.
 *
 * props:
 *  - direction: "up" | "left" | "right" | "scale"
 *  - delay: seconds
 *  - distance: px offset
 */
export default function AnimatedContent({
  children,
  direction = "up",
  delay = 0,
  distance = 40,
  duration = 0.8,
  className = "",
}) {
  const offsets = {
    up: { y: distance, x: 0 },
    left: { y: 0, x: -distance },
    right: { y: 0, x: distance },
    scale: { y: 0, x: 0 },
  };

  const initial = {
    opacity: 0,
    ...offsets[direction],
    scale: direction === "scale" ? 0.92 : 1,
  };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
