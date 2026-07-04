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

export function CarouselOrientation({
  align,
  img,
}: {
  align?: "start" | "center" | "end";
  img: string;
}) {
  return (
    <Carousel
      opts={{
        align: align || "center",
      }}
      orientation="vertical"
      className="w-full max-w-xs mx-auto"
    >
      <CarouselContent className="-mt-1 h-60">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="basis-1/2 pt-1">
            <div className="p-1">
              <Card className="p-0">
                <CardContent className="relative flex items-center justify-center -mt-1 h-48 w-full">
                  <Image
                    src={img}
                    alt={`Image ${index + 1}`}
                    className="object-cover"
                    fill
                  />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
