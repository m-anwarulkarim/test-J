"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  images: string[];
  alt: string;
};

export function ImageGallery({ images, alt }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3">
      {/* main image */}
      <div className="group relative overflow-hidden rounded-[28px] border border-blue-100 bg-card shadow-sm">
        <div className="relative aspect-[16/10]">
          <Image
            src={images[activeIndex]}
            alt={`${alt} - ${activeIndex + 1}`}
            fill
            className="object-cover"
          />
        </div>

        {images.length > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full border-white/30 bg-white/80 text-foreground opacity-0 shadow-md backdrop-blur-sm transition group-hover:opacity-100 hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full border-white/30 bg-white/80 text-foreground opacity-0 shadow-md backdrop-blur-sm transition group-hover:opacity-100 hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>

      {/* thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={[
                "relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition",
                index === activeIndex
                  ? "border-blue-600 shadow-sm"
                  : "border-blue-100 opacity-60 hover:opacity-100",
              ].join(" ")}
            >
              <Image
                src={src}
                alt={`${alt} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
