import AnimatedContent from "./AnimatedContent";
import "./Masonry.css";

/**
 * Masonry
 * Responsive grid where tiles can span different row heights,
 * each revealed with a staggered scale-fade as it enters view.
 */
export default function Masonry({ items = [] }) {
  return (
    <div className="masonry">
      {items.map((item, i) => (
        <AnimatedContent
          key={item.title}
          direction="scale"
          delay={(i % 4) * 0.07}
          duration={0.65}
          className="masonry__tile"
        >
          <span className="masonry__icon">{item.icon}</span>
          <h4 className="masonry__title">{item.title}</h4>
          {item.note && <p className="masonry__note">{item.note}</p>}
        </AnimatedContent>
      ))}
    </div>
  );
}
