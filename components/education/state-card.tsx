type StatCardProps = {
  value: string | number;
  label: string;
  bordered?: boolean;
};

export const StatCard = ({ value, label, bordered = false }: StatCardProps) => {
  return (
    <div
      className={`bg-card p-6 rounded-lg ${
        bordered ? "border border-ring" : "shadow"
      }`}
    >
      <div className="text-2xl font-bold text-primary">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};
