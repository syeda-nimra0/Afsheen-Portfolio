import { useRef } from "react";
import "./SpotlightCard.css";

/**
 * SpotlightCard
 * Mouse-tracking radial spotlight rendered via CSS custom properties.
 * Used for skill tiles and timeline entries.
 */
export default function SpotlightCard({ children, className = "", spotlightColor }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={spotlightColor ? { "--spot-color": spotlightColor } : undefined}
    >
      <div className="spotlight-card__glow" />
      <div className="spotlight-card__content">{children}</div>
    </div>
  );
}
