import "./SeamDivider.css";

/**
 * Signature element: a hand-stitched seam line that runs between sections.
 * Echoes needle-and-thread / atelier craft — fitting for a designer whose
 * work spans beauty and boutique commerce. Replaces a plain hairline rule
 * with something that carries texture and intention.
 */
export default function SeamDivider({ flip = false }) {
  return (
    <div className={`seam-divider ${flip ? "seam-divider--flip" : ""}`} aria-hidden="true">
      <svg
        className="seam-divider__svg"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="seam-divider__path"
          d="M0,32 C120,8 240,56 360,32 C480,8 600,56 720,32 C840,8 960,56 1080,32 C1200,8 1320,56 1440,32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="10 9"
          strokeLinecap="round"
        />
        <circle className="seam-divider__bead" cx="0" cy="32" r="3.5" />
      </svg>
    </div>
  );
}
