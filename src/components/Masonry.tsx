'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MasonryItem {
  id: string;
  img: string;
  url: string;
  height: number;
  hint?: string;
}

interface MasonryProps {
  items: MasonryItem[];
  scaleOnHover?: boolean;
  hoverScale?: number;
  blurToFocus?: boolean;
  colorShiftOnHover?: boolean;
}

const Masonry: React.FC<MasonryProps> = ({
  items,
  scaleOnHover = false,
  hoverScale = 1.05,
  blurToFocus = false,
  colorShiftOnHover = false,
}) => {
  return (
    <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
      {items.map((item, index) => (
        <div key={item.id} className="break-inside-avoid opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
          <Link href={item.url} target="_blank" rel="noopener noreferrer" className="block relative group overflow-hidden rounded-lg">
            <Image
              src={item.img}
              alt={`Showcase image ${item.id}`}
              width={600}
              height={item.height}
              data-ai-hint={item.hint}
              className={cn(
                'w-full h-auto object-cover transition-all duration-500 ease-in-out',
                scaleOnHover && 'group-hover:scale-[--hover-scale]',
                blurToFocus && 'blur-sm group-hover:blur-0',
                colorShiftOnHover && 'grayscale group-hover:grayscale-0'
              )}
              style={{'--hover-scale': hoverScale} as React.CSSProperties}
            />
            <div className="absolute inset-0 bg-black/20 opacity-100 group-hover:opacity-0 transition-opacity duration-300" />
            <div
              className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-dark-navy to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Masonry;
