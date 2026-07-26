"use client";

import * as React from "react";
import Image from "next/image";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import type { Product, SanityImage } from "@/lib/types/product";
import { urlFor } from "@/sanity/lib/image";

interface CarouselOrientationProps {
  align?: "start" | "center" | "end";
  product: Product;
  activeImage?: SanityImage;
  onSelectImage?: (image: SanityImage) => void;
}

export function CarouselOrientation({
  align = "center",
  product,
  activeImage,
  onSelectImage,
}: CarouselOrientationProps) {
  const [api, setApi] = React.useState<CarouselApi>();

  const images = product.images ?? [];

  const [internalActiveImage, setInternalActiveImage] = React.useState<
    SanityImage | undefined
  >(images[0]);

  const isControlled = activeImage !== undefined;

  const currentActiveImage = isControlled ? activeImage : internalActiveImage;

  const currentActiveIndex = Math.max(
    0,
    images.findIndex(
      (image) => image.asset?._ref === currentActiveImage?.asset?._ref,
    ),
  );

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      const newIndex = api.selectedScrollSnap();
      const newImage = images[newIndex];

      if (!newImage) return;

      if (isControlled && onSelectImage) {
        onSelectImage(newImage);
      } else {
        setInternalActiveImage(newImage);
      }
    };

    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api, images, isControlled, onSelectImage]);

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
        align,
      }}
      orientation="vertical"
      className="w-full max-w-xs mx-auto"
    >
      <CarouselContent className="-mt-1 h-60">
        {images.map((image, index) => {
          const imageUrl = urlFor(image).width(600).height(600).url();

          const isActive =
            image.asset?._ref === currentActiveImage?.asset?._ref;

          return (
            <CarouselItem
              key={image.asset?._ref ?? index}
              className="basis-1/2 pt-1 cursor-pointer"
              onClick={() => api?.scrollTo(index)}
            >
              <div className="p-1">
                <Card
                  className={`p-0 transition-all duration-200 ${
                    isActive
                      ? "ring-2 ring-primary scale-[0.98]"
                      : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <CardContent className="relative flex items-center justify-center -mt-1 h-48 w-full overflow-hidden rounded-lg">
                    <Image
                      src={imageUrl}
                      alt={image.alt ?? `${product.name} image ${index + 1}`}
                      fill
                      className="object-cover"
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
