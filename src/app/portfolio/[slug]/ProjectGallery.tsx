"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { Attachment } from "airtable";

interface ProjectGalleryProps {
  images: (string | Attachment)[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = 600; // Width of one image
    const currentScroll = scrollContainerRef.current.scrollLeft;
    const newScroll = direction === 'left' 
      ? currentScroll - scrollAmount 
      : currentScroll + scrollAmount;

    scrollContainerRef.current.scrollTo({
      left: newScroll,
      behavior: 'smooth'
    });
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-medium">Gallery</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollGallery('left')}
            className="p-2 text-dark-500 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white transition-colors"
            aria-label="Scroll left"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollGallery('right')}
            className="p-2 text-dark-500 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white transition-colors"
            aria-label="Scroll right"
          >
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div 
        ref={scrollContainerRef}
        className="flex gap-8 overflow-x-auto scrollbar-hide smooth-scroll"
      >
        {images.map((image, index) => {
          const imageUrl = typeof image === 'string' ? image : image.url;
          const thumbnailUrl = typeof image === 'string' ? image : image.thumbnails?.small?.url;

          return (
            <div 
              key={index}
              className="flex-shrink-0 h-[400px] rounded-lg overflow-hidden bg-dark-100 dark:bg-dark-100"
            >
              <Image
                src={imageUrl}
                alt={`${title} - Image ${index + 1}`}
                className="w-full h-full object-cover"
                width={800}
                height={600}
                placeholder="blur"
                blurDataURL={thumbnailUrl}
                loading="lazy"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
} 