"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";

interface CarouselOrientationProps {
  align?: "start" | "center" | "end";
  product: {
    id: number;
    name: string;
    price: number | string;
    images: string[];
    description: string;
  };
  activeImage?: string; // Changed to string
  onSelectImage?: (imgUrl: string) => void; // Changed to emit string
}

export function CarouselOrientation({
  align = "center",
  product,
  activeImage,
  onSelectImage,
}: CarouselOrientationProps) {
  const [api, setApi] = React.useState<CarouselApi>();

  // Internal fallback string state (defaults to the first image URL)
  const [internalActiveImage, setInternalActiveImage] = React.useState(
    product.images[0] || "",
  );

  const isControlled = activeImage !== undefined;
  const currentActiveImage = isControlled ? activeImage : internalActiveImage;

  // Find the numerical index corresponding to the current active image string
  const currentActiveIndex = Math.max(
    0,
    product.images.indexOf(currentActiveImage),
  );

  // 1. Sync React State when user clicks arrow buttons or swipes
  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      const newIndex = api.selectedScrollSnap();
      const newImageUrl = product.images[newIndex];

      if (!newImageUrl) return;

      if (isControlled && onSelectImage) {
        onSelectImage(newImageUrl);
      } else {
        setInternalActiveImage(newImageUrl);
      }
    };

    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api, isControlled, onSelectImage, product.images]);

  // 2. Scroll carousel into position when string prop changes externally
  React.useEffect(() => {
    if (!api) return;
    if (api.selectedScrollSnap() !== currentActiveIndex) {
      api.scrollTo(currentActiveIndex);
    }
  }, [api, currentActiveIndex]);

  return (
    <Carousel
      setApi={setApi}
      opts={{
        align: align,
      }}
      orientation="vertical"
      className="w-full max-w-xs mx-auto"
    >
      <CarouselContent className="-mt-1 h-60">
        {product.images.map((img, index) => {
          const isActive = img === currentActiveImage; // Direct string comparison

          return (
            <CarouselItem
              key={index}
              className="basis-1/2 pt-1 cursor-pointer"
              onClick={() => api?.scrollTo(index)}
            >
              <div className="p-1">
                <Card
                  className={`p-0 transition-all duration-200 ${isActive ? "ring-2 ring-primary scale-[0.98]" : "opacity-60 hover:opacity-90"}`}
                >
                  <CardContent className="relative flex items-center justify-center -mt-1 h-48 w-full overflow-hidden rounded-lg">
                    <Image
                      src={img}
                      alt={`${product.name} image ${index + 1}`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
