import "./Button.css";
import type { ButtonProps } from "./types";

const Button = ({
  label,
  icon,
  iconPosition = "left",
  variant = "primary",
  fullWidth = false,
  className = "",
  onClick,
  onHoverStart,
  onHoverEnd,
  ...props
}: ButtonProps) => {
  // Constructing class names manually for standard CSS
  const classNames = ["btn", `btn-${variant}`, fullWidth ? "btn-full-width" : "", iconPosition === "right" ? "btn-reverse" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classNames} onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd} {...props} onClick={onClick}>
      {icon && <span className="icon-container">{icon}</span>}
      <span className="label-text">{label}</span>
    </button>
  );
};

export { Button };
export type { ButtonProps };
