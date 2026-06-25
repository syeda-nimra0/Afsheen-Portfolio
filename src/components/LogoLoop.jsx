import "./LogoLoop.css";

/**
 * LogoLoop
 * Infinite horizontal marquee with edge fade and hover-pause.
 * Used to showcase the tech stack / tool icons.
 */
export default function LogoLoop({ items = [], speed = 28 }) {
  return (
    <div className="logo-loop">
      <div className="logo-loop__fade logo-loop__fade--left" aria-hidden="true" />
      <div className="logo-loop__fade logo-loop__fade--right" aria-hidden="true" />
      <div className="logo-loop__track" style={{ animationDuration: `${speed}s` }}>
        {[...items, ...items].map((item, i) => (
          <div className="logo-loop__item" key={i}>
            <span className="logo-loop__icon">{item.icon}</span>
            <span className="logo-loop__label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
