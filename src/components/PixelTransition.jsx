import { useRef, useState } from "react";
import "./PixelTransition.css";

/**
 * PixelTransition
 * On hover, a grid of tiles wipes away in a staggered sequence to reveal
 * the "back" content (e.g. project links / details) under the thumbnail.
 */
export default function PixelTransition({
  front,
  back,
  gridSize = 7,
  className = "",
}) {
  const [active, setActive] = useState(false);
  const containerRef = useRef(null);

  const tiles = Array.from({ length: gridSize * gridSize });

  return (
    <div
      ref={containerRef}
      className={`pixel-transition ${className}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      tabIndex={0}
    >
      <div className="pixel-transition__layer pixel-transition__back">{back}</div>
      <div className="pixel-transition__layer pixel-transition__front">{front}</div>

      <div
        className={`pixel-transition__grid ${active ? "is-active" : ""}`}
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)`, gridTemplateRows: `repeat(${gridSize}, 1fr)` }}
        aria-hidden="true"
      >
        {tiles.map((_, i) => (
          <span
            key={i}
            className="pixel-transition__tile"
            style={{ transitionDelay: `${(i % gridSize) * 18 + Math.floor(i / gridSize) * 14}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
