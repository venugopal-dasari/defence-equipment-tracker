interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  tone?: "success" | "warning" | "danger" | "info";
  onClick?: () => void;
}

export const StatCard = ({
  title,
  value,
  subtitle,
  tone = "info",
  onClick,
}: StatCardProps) => {
  return (
    <button
      type="button"
      className={["stat-card", tone, onClick ? "interactive" : ""]
        .join(" ")
        .trim()}
      onClick={onClick}
    >
      <p>{title}</p>
      <h3>{value}</h3>
      {subtitle && <span>{subtitle}</span>}
    </button>
  );
};
