'use client';

import React, { useEffect, useRef, useCallback, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const galleryItems = [
  { id: '1', img: 'https://i.postimg.cc/TPtpZZtz/1.jpg', url: '#', hint: 'office meeting' },
  { id: '2', img: 'https://i.postimg.cc/TPd0656p/10.jpg', url: '#', hint: 'group photo' },
  { id: '3', img: 'https://i.postimg.cc/nL3kcVFT/11.jpg', url: '#', hint: 'presentation event' },
  { id: '4', img: 'https://i.postimg.cc/Kz45KX4b/12.jpg', url: '#', hint: 'conference discussion' },
  { id: '5', img: 'https://i.postimg.cc/wvPQLWsm/13.jpg', url: '#', hint: 'team award' },
  { id: '6', img: 'https://i.postimg.cc/XNp2q5y5/2.jpg', url: '#', hint: 'office collaboration' },
  { id: '7', img: 'https://i.postimg.cc/MXJT7xGQ/3.jpg', url: '#', hint: 'seminar speaker' },
  { id: '8', img: 'https://i.postimg.cc/4dMn3pkw/4.jpg', url: '#', hint: 'business handshake' },
  { id: '9', img: 'https://i.postimg.cc/FzLzk1hv/5.jpg', url: '#', hint: 'team picture' },
  { id: '10', img: 'https://i.postimg.cc/HWR6yLQh/6.jpg', url: '#', hint: 'group seminar' },
  { id: '11', img: 'https://i.postimg.cc/ZKNVFhHK/7.jpg', url: '#', hint: 'award ceremony' },
];

interface RollingGalleryProps {
  autoplay?: boolean;
  pauseOnHover?: boolean;
  speed?: number;
  className?: string;
}

const RollingGallery: React.FC<RollingGalleryProps> = ({
  autoplay = true,
  pauseOnHover = true,
  speed = 1,
  className,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number>();
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const duplicatedItems = [...galleryItems, ...galleryItems];

  const animateScroll = useCallback(() => {
    if (scrollerRef.current) {
      const scroller = scrollerRef.current;
      scroller.scrollLeft += speed;
      if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
        scroller.scrollLeft = 0;
      }
    }
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, [speed]);

  const startScrolling = useCallback(() => {
    if (!autoplay || animationFrameId.current) return;
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, [autoplay, animateScroll]);

  const stopScrolling = useCallback(() => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = undefined;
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
    if (!scroller) return;

    const handleMouseEnter = () => {
      if (pauseOnHover) stopScrolling();
    };

    const handleMouseLeave = () => {
      if (pauseOnHover && !isDragging) startScrolling();
    };

    startScrolling();
    scroller.addEventListener('mouseenter', handleMouseEnter);
    scroller.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      stopScrolling();
      scroller.removeEventListener('mouseenter', handleMouseEnter);
      scroller.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [startScrolling, stopScrolling, pauseOnHover, isDragging]);

  return (
    <section className={cn('bg-dark-navy py-20 sm:py-28', className)}>
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-headline font-bold text-center break-words">
                    <span className="text-accent">Visual Highlights of </span>
                    <span className="text-primary">AFCO LLP</span>
                </h2>
                <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
                    Each image tells a story — explore key moments from our legal, tax, and corporate journey.
                </p>
            </div>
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
                    "w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]",
                    "cursor-grab select-none"
                )}
            >
                <div className="flex gap-4 sm:gap-8">
                    {duplicatedItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex-shrink-0 w-[260px] h-[360px] sm:w-[300px] sm:h-[400px] group pointer-events-none">
                           <Link href={item.url} target="_blank" rel="noopener noreferrer" className="block relative w-full h-full rounded-lg overflow-hidden shadow-lg pointer-events-auto">
                                <Image
                                    src={item.img}
                                    alt={`Gallery image ${item.id}`}
                                    fill
                                    data-ai-hint={item.hint}
                                    className="object-cover w-full h-full transition-all duration-500 ease-in-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};

export default RollingGallery;


    