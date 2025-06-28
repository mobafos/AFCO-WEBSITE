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
    <div className="bg-card p-8 md:p-10 rounded-lg border border-border shadow-md text-center flex flex-col items-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="relative mb-6 md:mb-8">
        <div className="bg-muted rounded-full p-6">
            <Icon className="w-10 h-10 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center border-2 border-card">
          {number}
        </div>
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-xs text-sm md:text-base">
        {description}
      </p>
      <a href="#" className="text-primary font-bold hover:underline mt-auto text-sm md:text-base">
        Read More &gt;
      </a>
    </div>
  );
};

export default ServiceCard;
