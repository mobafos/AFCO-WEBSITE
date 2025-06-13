interface StatItemProps {
  number: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ number, label }) => {
  return (
    <div className="flex flex-col items-start text-left">
      <span className="font-body text-3xl font-bold text-foreground">{number}</span>
      <span className="font-body uppercase text-xs text-primary font-medium mt-1">{label}</span>
    </div>
  );
};

export default StatItem;
