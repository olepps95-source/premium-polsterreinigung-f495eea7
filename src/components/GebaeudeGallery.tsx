import { useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type GalleryImage = { src: string; alt: string };

// Keep quarter-width desktop photos; center three full slides between two clipped neighbors.
export function GebaeudeGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? undefined : images[activeIndex];

  const changeImage = (direction: number) => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex + direction + images.length) % images.length);
  };

  return (
    <Dialog open={activeIndex !== null} onOpenChange={(open) => { if (!open) setActiveIndex(null); }}>
      <Carousel opts={{ align: "start", slidesToScroll: 1, loop: true, containScroll: false, breakpoints: { "(min-width: 768px)": { align: "center", startIndex: 2 } } }} aria-label="Einblicke in unsere Arbeit" className="w-full touch-pan-y">
        <CarouselContent className="-ml-0.5">
          {images.map((image, index) => (
            <CarouselItem key={image.alt} className="pl-0.5 basis-[calc(88vw+2px)] md:basis-1/4">
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Bild öffnen: ${image.alt}`}
                  className="block h-auto w-full aspect-[4/3] overflow-hidden rounded-none p-0"
                >
                  <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover" />
                </Button>
              </DialogTrigger>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 4 && (
          <>
            <CarouselPrevious aria-label="Vorherige Bilder" title="Vorherige Bilder" className="hidden md:flex left-3 h-10 w-10 bg-background shadow-soft" />
            <CarouselNext aria-label="Nächste Bilder" title="Nächste Bilder" className="hidden md:flex right-3 h-10 w-10 bg-background shadow-soft" />
          </>
        )}
      </Carousel>

      <DialogContent
        aria-describedby="gebaeude-gallery-description"
        className="left-0 top-0 w-screen max-w-none h-[100dvh] translate-x-0 translate-y-0 grid-rows-[auto_minmax(0,1fr)] gap-0 border-0 p-0 rounded-none sm:rounded-none [&>button:last-child]:hidden"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            changeImage(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <DialogTitle className="sr-only">Einblicke in unsere Arbeit</DialogTitle>
          <DialogDescription id="gebaeude-gallery-description" className="sr-only">{activeImage?.alt}</DialogDescription>
          <span className="text-sm tabular-nums text-muted-foreground">{activeIndex === null ? 0 : activeIndex + 1} / {images.length}</span>
          <DialogClose asChild>
            <Button variant="ghost" size="icon" aria-label="Bild schließen" title="Bild schließen"><X className="h-5 w-5" /></Button>
          </DialogClose>
        </div>
        <div className="relative min-h-0 px-3 pb-4 md:px-16">
          {activeImage && <img src={activeImage.src} alt={activeImage.alt} className="h-full w-full object-contain" />}
          <Button variant="outline" size="icon" onClick={() => changeImage(-1)} aria-label="Vorheriges Bild" title="Vorheriges Bild" className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 bg-background shadow-soft"><ArrowLeft className="h-5 w-5" /></Button>
          <Button variant="outline" size="icon" onClick={() => changeImage(1)} aria-label="Nächstes Bild" title="Nächstes Bild" className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 bg-background shadow-soft"><ArrowRight className="h-5 w-5" /></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
