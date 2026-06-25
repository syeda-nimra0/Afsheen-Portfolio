import "./StarBorder.css";

/**
 * StarBorder
 * Button/link wrapper with an animated gradient sweep traveling around
 * the border edge — used for primary CTAs.
 */
export default function StarBorder({
  as: Tag = "button",
  children,
  className = "",
  ...rest
}) {
  return (
    <Tag className={`star-border ${className}`} {...rest}>
      <span className="star-border__sweep" aria-hidden="true" />
      <span className="star-border__label">{children}</span>
    </Tag>
  );
}
