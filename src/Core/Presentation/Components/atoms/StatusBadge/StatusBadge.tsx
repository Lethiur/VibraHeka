import "./StatusBadge.scss";

export interface StatusBadgeProps {
  active: boolean;
  activeLabel: string;
  inactiveLabel: string;
  className?: string;
}

/**
 * Reusable active/inactive status pill atom styled with Organic Sanctuary tokens.
 */
export default function StatusBadge({
  active,
  activeLabel,
  inactiveLabel,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={`status-badge ${active ? "status-badge--active" : "status-badge--inactive"} ${className ?? ""}`.trim()}
    >
      {active ? activeLabel : inactiveLabel}
    </span>
  );
}
