import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { nextCardImageIndex, normalizeCardImages } from "@/lib/cardImages";

interface ProjectImageCarouselProps {
  images: string[];
  title: string;
  onImageClick?: (index: number) => void;
  /** Card banners advance automatically unless reduced motion is requested. */
  autoPlay?: boolean;
  intervalMs?: number;
  /** Exploration and blog cards keep their clean cover without extra controls. */
  showControls?: boolean;
  imageClassName?: string;
}

const ProjectImageCarousel = memo(({
  images,
  title,
  onImageClick,
  autoPlay = true,
  intervalMs = 4000,
  showControls = true,
  imageClassName = "",
}: ProjectImageCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const resolvedImages = useMemo(() => normalizeCardImages(images), [images]);
  const imageKey = resolvedImages.join("\n");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const availableImages = useMemo(
    () => resolvedImages.filter((src) => !failedSources.includes(src)),
    [resolvedImages, failedSources],
  );
  const safeIndex = availableImages.length ? currentIndex % availableImages.length : 0;
  const currentImage = availableImages[safeIndex];

  useEffect(() => {
    setCurrentIndex(0);
    setImageLoaded(false);
    setFailedSources([]);
  }, [imageKey]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || !isVisible || availableImages.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setImageLoaded(false);
      setCurrentIndex((previous) => nextCardImageIndex(previous, availableImages.length));
    }, Math.max(2000, intervalMs));

    return () => window.clearInterval(timer);
  }, [autoPlay, availableImages.length, imageKey, intervalMs, isVisible]);

  const goToPrevious = useCallback((event: React.MouseEvent) => {
    event.stopPropagation();
    setImageLoaded(false);
    setCurrentIndex((previous) => previous <= 0 ? availableImages.length - 1 : previous - 1);
  }, [availableImages.length]);

  const goToNext = useCallback((event: React.MouseEvent) => {
    event.stopPropagation();
    setImageLoaded(false);
    setCurrentIndex((previous) => nextCardImageIndex(previous, availableImages.length));
  }, [availableImages.length]);

  const handleDotClick = useCallback((event: React.MouseEvent, index: number) => {
    event.stopPropagation();
    setImageLoaded(false);
    setCurrentIndex(index);
  }, []);

  const handleError = useCallback(() => {
    if (!currentImage) return;
    setFailedSources((previous) => previous.includes(currentImage) ? previous : [...previous, currentImage]);
    setImageLoaded(false);
    setCurrentIndex(0);
  }, [currentImage]);

  return (
    <div ref={containerRef} className="relative h-full w-full bg-muted group/carousel" data-carousel-index={safeIndex}>
      {currentImage ? (
        <img
          key={currentImage}
          src={currentImage}
          alt={`${title} - Image ${safeIndex + 1}`}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out group-hover/project-card:scale-[1.03] ${imageLoaded ? "opacity-100" : "opacity-0"} ${onImageClick ? "cursor-pointer" : ""} ${imageClassName}`}
          loading={safeIndex === 0 ? "lazy" : "eager"}
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={handleError}
          onClick={(event) => {
            if (!onImageClick) return;
            event.stopPropagation();
            onImageClick(safeIndex);
          }}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground" role="img" aria-label={`${title} photo unavailable`}>
          <ImageOff className="h-7 w-7" aria-hidden="true" />
          <span className="text-xs">Photo unavailable</span>
        </div>
      )}

      {!imageLoaded && currentImage && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-muted animate-pulse" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent animate-shimmer" />
        </div>
      )}

      {availableImages.length > 1 && (
        <img
          src={availableImages[nextCardImageIndex(safeIndex, availableImages.length)]}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="pointer-events-none absolute -z-10 h-px w-px opacity-0"
        />
      )}

      {showControls && availableImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrevious}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 p-2 text-foreground opacity-0 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-background group-hover/carousel:opacity-100"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 p-2 text-foreground opacity-0 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-background group-hover/carousel:opacity-100"
            aria-label="Next image"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 bg-foreground/40 px-1">
            {availableImages.map((src, index) => (
              <button
                type="button"
                key={src}
                onClick={(event) => handleDotClick(event, index)}
                className="group/dot inline-flex min-h-8 min-w-8 items-center justify-center"
                aria-label={`Go to image ${index + 1}`}
              >
                <span className={`block h-2 transition-all duration-200 ${index === safeIndex ? "w-5 bg-background" : "w-2 bg-background/60 group-hover/dot:bg-background"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
});

ProjectImageCarousel.displayName = "ProjectImageCarousel";

export default ProjectImageCarousel;
