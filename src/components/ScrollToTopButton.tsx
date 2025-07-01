'use client';

import React, { useState, useEffect } from 'react';
import { Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="default"
            size="icon"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={cn(
              'fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-primary/50 hover:shadow-xl',
              isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
            )}
          >
            <Hammer
              className={cn(
                'h-7 w-7',
                isSpinning && 'animate-spin-once'
              )}
              onAnimationEnd={() => setIsSpinning(false)}
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>Scroll to Top</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default ScrollToTopButton;
