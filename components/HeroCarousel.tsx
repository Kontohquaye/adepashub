"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

interface HeroCarouselProps {
  images: string[];
  altPrefix?: string;
  align?: "start" | "center" | "end";
}

export function HeroCarousel({
  images = [],
  altPrefix = "Gallery image",
  align = "start",
}: HeroCarouselProps) {
  if (images.length === 0) {
    return (
      <div className="flex h-48 w-full items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
        No images available
      </div>
    );
  }

  return (
    <div className="relative w-full px-12">
      <Carousel
        opts={{
          align: align,
          containScroll: "keepSnaps",
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {images.map((img, index) => (
            <CarouselItem
              key={index}
              className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
            >
              <div className="p-1">
                <Card className="overflow-hidden border p-0">
                  <CardContent className="relative aspect-square p-0 w-full">
                    <Image
                      src={img}
                      alt={`${altPrefix} ${index + 1}`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="-left-10" />
        <CarouselNext className="-right-10" />
      </Carousel>
    </div>
  );
}
