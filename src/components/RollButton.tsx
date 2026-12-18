"use client";

interface RollButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

export function RollButton({
  label,
  onClick,
  className = "",
  type = "button",
}: RollButtonProps) {
  return (
    <button type={type} onClick={onClick} className={`cta-btn ${className}`}>
      <span className="button-roll">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
    </button>
  );
}
