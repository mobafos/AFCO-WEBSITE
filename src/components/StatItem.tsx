interface StatItemProps {
  number: string;
  label: string;
  numberColor?: string;
}

const StatItem: React.FC<StatItemProps> = ({ number, label, numberColor = "text-foreground" }) => {
  return (
    <div className="flex flex-col items-center text-center">
      <span className={`font-body text-3xl md:text-4xl lg:text-5xl font-bold ${numberColor}`}>{number}</span>
      <span className="font-body uppercase text-xs md:text-sm text-primary font-medium mt-1">{label}</span>
    </div>
  );
};

export default StatItem;
