"use client";

interface RollButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export function RollButton({
  label,
  onClick,
  href,
  external = false,
  className = "",
  type = "button",
}: RollButtonProps) {
  const inner = (
    <span className="button-roll">
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={`cta-btn ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`cta-btn ${className}`}>
      {inner}
    </button>
  );
}
