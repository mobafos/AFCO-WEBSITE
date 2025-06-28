import type { LucideProps } from 'lucide-react';
import type React from 'react';

interface ServiceCardProps {
  icon: React.ComponentType<LucideProps>;
  number: string;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, number, title, description }) => {
  return (
    <div className="bg-card p-8 rounded-lg border border-border shadow-md text-center flex flex-col items-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="relative mb-6">
        <div className="bg-muted rounded-full p-5">
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-card">
          {number}
        </div>
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-xs text-sm">
        {description}
      </p>
      <a href="#" className="text-primary font-bold hover:underline mt-auto text-sm">
        Read More &gt;
      </a>
    </div>
  );
};

export default ServiceCard;
