'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const galleryItems = [
  { id: '1', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484845024_1038438771640404_236240695099399620_n.jpg', url: '#', hint: 'office meeting' },
  { id: '2', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484870326_1035183348632613_974962908880681514_n.jpg', url: '#', hint: 'group photo' },
  { id: '3', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484519559_1033784772105804_4705013213373777116_n.jpg', url: '#', hint: 'presentation event' },
  { id: '4', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484176192_1031996432284638_4030737682760964134_n.jpg', url: '#', hint: 'conference discussion' },
  { id: '5', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/481193749_9451095261616905_7119903863436775956_n.jpg', url: '#', hint: 'team award' },
  { id: '6', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/481898777_9506577302735367_5571073441225665194_n.jpg', url: '#', hint: 'office collaboration' },
  { id: '7', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484049576_1031996585617956_3383938361546897913_n.jpg', url: '#', hint: 'seminar speaker' },
  { id: '8', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485072791_1038440278306920_7693962305806040508_n.jpg', url: '#', hint: 'business handshake' },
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

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleMouseEnter = () => {
      if (pauseOnHover) stopScrolling();
    };

    const handleMouseLeave = () => {
      if (pauseOnHover) startScrolling();
    };

    startScrolling();
    scroller.addEventListener('mouseenter', handleMouseEnter);
    scroller.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      stopScrolling();
      scroller.removeEventListener('mouseenter', handleMouseEnter);
      scroller.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [startScrolling, stopScrolling, pauseOnHover]);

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
                className="w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]"
            >
                <div className="flex gap-4 sm:gap-8">
                    {duplicatedItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex-shrink-0 w-[260px] h-[360px] sm:w-[300px] sm:h-[400px] group">
                           <Link href={item.url} target="_blank" rel="noopener noreferrer" className="block relative w-full h-full rounded-lg overflow-hidden shadow-lg">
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
