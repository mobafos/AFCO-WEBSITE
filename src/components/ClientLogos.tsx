'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const LOGO_URLS = [
  "https://i.postimg.cc/FKzJNHRf/asd.png",
  "https://i.postimg.cc/KjmPZzbT/10.png",
  "https://i.postimg.cc/C5JjdgMQ/11.png",
  "https://i.postimg.cc/FFxbTjbV/12.png",
  "https://i.postimg.cc/sDDYqvwd/13.png",
  "https://i.postimg.cc/rFn1kMPd/14.png",
  "https://i.postimg.cc/fRVxWpG8/15.png",
  "https://i.postimg.cc/6pFC8zwt/16.png",
  "https://i.postimg.cc/s2S77SDS/17.png",
  "https://i.postimg.cc/BQMgnxXn/2.png",
  "https://i.postimg.cc/RhTTftdG/3.png",
  "https://i.postimg.cc/2jdGPpYv/4.png",
  "https://i.postimg.cc/nrxkC24C/5.png",
  "https://i.postimg.cc/y8GyFshq/6.png",
  "https://i.postimg.cc/6QGLcgz8/7.png",
  "https://i.postimg.cc/0QRGBnHc/8.png",
  "https://i.postimg.cc/B6T59Frs/9.png"
];

const ClientLogos: React.FC = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Logos are duplicated for a seamless loop
  const logos = [...LOGO_URLS, ...LOGO_URLS];

  const startScrolling = useCallback(() => {
    // Do not start if it's already running
    if (intervalRef.current) return;
    
    intervalRef.current = setInterval(() => {
      if (scrollerRef.current && !isDragging) {
        const scroller = scrollerRef.current;
        // If we reach the end of the first set of logos, reset to the beginning instantly
        if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
          scroller.scrollLeft = 0;
        } else {
          scroller.scrollLeft += 1; // Speed of the scroll
        }
      }
    }, 20); // Interval time controls speed
  }, [isDragging]);

  const stopScrolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;
    stopScrolling();
    setIsDragging(true);
    setStartX(e.pageX - scrollerRef.current.offsetLeft);
    setScrollLeft(scrollerRef.current.scrollLeft);
    scrollerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
    startScrolling();
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
    startScrolling();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    const walk = (x - startX) * 2; //scroll-fast
    scrollerRef.current.scrollLeft = scrollLeft - walk;
  };
  
  useEffect(() => {
    const scroller = scrollerRef.current;

    if (scroller) {
        startScrolling();
        scroller.addEventListener('mouseenter', stopScrolling);
        scroller.addEventListener('mouseleave', () => {
            if (!isDragging) startScrolling();
        });
        
        // Cleanup on unmount
        return () => {
            stopScrolling();
            scroller.removeEventListener('mouseenter', stopScrolling);
            scroller.removeEventListener('mouseleave', () => {
                if (!isDragging) startScrolling();
            });
        };
    }
  }, [startScrolling, stopScrolling, isDragging]);

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-center text-sm font-bold uppercase text-gray-300 tracking-widest mb-8">
        Trusted by leading companies
      </h2>
      <div 
        ref={scrollerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={(e) => handleMouseDown(e as any)}
        onTouchMove={(e) => handleMouseMove(e as any)}
        onTouchEnd={handleMouseUp}
        className={cn(
            "relative w-full overflow-x-auto overflow-y-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
            "cursor-grab select-none"
        )}
      >
        <div className="flex items-center gap-16 px-8">
          {logos.map((url, index) => (
            <div key={index} className="flex-shrink-0 flex items-center justify-center h-32 pointer-events-none">
              <Image src={url} alt={`Client logo ${index + 1}`} width={240} height={100} className="object-contain h-auto" data-ai-hint="company logo" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;
