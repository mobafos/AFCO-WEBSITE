
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface ServiceNavItem {
  id: string;
  title: string;
  icon: LucideIcon;
}

interface ServicesSidebarProps {
  services: ServiceNavItem[];
}

const ServicesSidebar: React.FC<ServicesSidebarProps> = ({ services }) => {
  const [activeId, setActiveId] = useState('');
  const observer = useRef<IntersectionObserver | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disconnect previous observer
    if (observer.current) {
      observer.current.disconnect();
    }
    
    // Create new observer
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px', threshold: 0 }
    );
    
    // Observe all service sections
    const elements = document.querySelectorAll('[id^="taxation-"], [id^="corporate-"], [id^="bookkeeping-"], [id^="human-"], [id^="financial-"], [id^="capacity-"], [id^="business-"], [id^="other-"], [id^="trainings-"]');
    elements.forEach((el) => {
      if(observer.current) {
        observer.current.observe(el)
      }
    });

    // Cleanup
    return () => {
        if(observer.current) {
            observer.current.disconnect()
        }
    };
  }, [services]);

  // Scroll active item into view
  useEffect(() => {
    const activeItem = document.querySelector(`[data-service-id="${activeId}"]`);
    if (activeItem && sidebarRef.current) {
      activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeId]);

  return (
    <div ref={sidebarRef} className="bg-white/5 border border-primary/20 rounded-lg p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 max-h-[80vh] overflow-y-auto hide-scrollbar">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 px-2">
        Service Menu
      </h3>
      <nav>
        <ul className="space-y-1">
          {services.map((service) => (
            <li key={service.id} data-service-id={service.id}>
              <Link
                href={`#${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(service.id)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                  // Manually set active state on click for responsiveness
                  setActiveId(service.id);
                }}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200',
                  activeId === service.id
                    ? 'bg-primary text-primary-foreground scale-105 shadow-lg'
                    : 'text-gray-300 hover:bg-primary/10 hover:text-white hover:pl-5'
                )}
              >
                <service.icon className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{service.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default ServicesSidebar;
