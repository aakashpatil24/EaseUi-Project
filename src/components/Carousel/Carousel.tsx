import React, { useState, useEffect, useCallback, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const carouselVariants = cva(
  "relative overflow-hidden rounded-xl w-full select-none",
  {
    variants: {
      variant: {
        default:
          "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 shadow-sm",
        outline:
          "bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100",
        glass:
          "backdrop-blur-md bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 text-gray-900 dark:text-gray-100 shadow-lg",
        flat: "bg-transparent text-gray-900 dark:text-gray-100",
      },
      size: {
        sm: "h-48",
        md: "h-72",
        lg: "h-96",
        auto: "h-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface CarouselProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof carouselVariants> {
  children?: React.ReactNode[];
  items?: React.ReactNode[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  showArrows?: boolean;
  showIndicators?: boolean;
  indicatorType?: "dots" | "bars" | "numbers";
  effect?: "slide" | "fade";
  onSlideChange?: (currentIndex: number) => void;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      children,
      items,
      variant,
      size,
      autoPlay = false,
      autoPlayInterval = 3000,
      pauseOnHover = true,
      loop = true,
      showArrows = true,
      showIndicators = true,
      indicatorType = "dots",
      effect = "slide",
      onSlideChange,
      className,
      onMouseEnter,
      onMouseLeave,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const rawSlides = items || React.Children.toArray(children);
    const totalSlides = rawSlides.length;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const goTo = useCallback(
      (index: number) => {
        if (totalSlides === 0) return;
        let nextIndex = index;
        if (index < 0) {
          nextIndex = loop ? totalSlides - 1 : 0;
        } else if (index >= totalSlides) {
          nextIndex = loop ? 0 : totalSlides - 1;
        }
        setCurrentIndex(nextIndex);
        onSlideChange?.(nextIndex);
      },
      [totalSlides, loop, onSlideChange],
    );

    const next = useCallback(
      () => goTo(currentIndex + 1),
      [goTo, currentIndex],
    );
    const prev = useCallback(
      () => goTo(currentIndex - 1),
      [goTo, currentIndex],
    );

    useEffect(() => {
      if (totalSlides === 0) {
        setCurrentIndex(0);
      } else if (currentIndex >= totalSlides) {
        setCurrentIndex(totalSlides - 1);
      }
    }, [currentIndex, totalSlides]);

    // Autoplay
    useEffect(() => {
      if (!autoPlay || (pauseOnHover && isHovered) || totalSlides <= 1) return;
      const timer = setInterval(next, autoPlayInterval);
      return () => clearInterval(timer);
    }, [
      autoPlay,
      autoPlayInterval,
      pauseOnHover,
      isHovered,
      next,
      totalSlides,
    ]);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };

    if (totalSlides === 0) {
      return (
        <div
          ref={ref}
          className={cn(
            carouselVariants({ variant, size }),
            "flex items-center justify-center p-8",
            className,
          )}
          {...props}
        >
          <span className="text-gray-400">No slides provided</span>
        </div>
      );
    }

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        className={cn(carouselVariants({ variant, size }), className)}
        onMouseEnter={(event) => {
          onMouseEnter?.(event);
          if (!event.defaultPrevented) setIsHovered(true);
        }}
        onMouseLeave={(event) => {
          onMouseLeave?.(event);
          if (!event.defaultPrevented) setIsHovered(false);
        }}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Carousel"
        {...props}
      >
        {/* Slides Track */}
        {effect === "slide" ? (
          <div
            className="flex h-full w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {rawSlides.map((slide, idx) => (
              <div
                key={idx}
                className="w-full h-full shrink-0 flex items-center justify-center"
                aria-hidden={idx !== currentIndex}
              >
                {slide}
              </div>
            ))}
          </div>
        ) : (
          <div className="relative w-full h-full">
            {rawSlides.map((slide, idx) => (
              <div
                key={idx}
                className={cn(
                  "absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-500 ease-in-out",
                  idx === currentIndex
                    ? "opacity-100 z-10"
                    : "opacity-0 z-0 pointer-events-none",
                )}
                aria-hidden={idx !== currentIndex}
              >
                {slide}
              </div>
            ))}
          </div>
        )}

        {/* Navigation Arrows */}
        {showArrows && totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              disabled={!loop && currentIndex === 0}
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full",
                "bg-black/30 hover:bg-black/50 text-white backdrop-blur-xs transition-all",
                "disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer",
              )}
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!loop && currentIndex === totalSlides - 1}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full",
                "bg-black/30 hover:bg-black/50 text-white backdrop-blur-xs transition-all",
                "disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer",
              )}
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Indicators */}
        {showIndicators && totalSlides > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {indicatorType === "dots" &&
              rawSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all cursor-pointer",
                    idx === currentIndex
                      ? "bg-indigo-600 dark:bg-indigo-400 w-6"
                      : "bg-gray-400/60 dark:bg-gray-500/60 hover:bg-gray-400 dark:hover:bg-gray-300",
                  )}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={idx === currentIndex ? "true" : undefined}
                />
              ))}

            {indicatorType === "bars" &&
              rawSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all cursor-pointer",
                    idx === currentIndex
                      ? "w-8 bg-indigo-600 dark:bg-indigo-400"
                      : "w-4 bg-gray-400/50 dark:bg-gray-600 hover:bg-gray-400",
                  )}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}

            {indicatorType === "numbers" && (
              <div className="px-2.5 py-1 rounded-full text-xs font-medium bg-black/40 backdrop-blur-xs text-white">
                {currentIndex + 1} / {totalSlides}
              </div>
            )}
          </div>
        )}
      </div>
    );
  },
);

Carousel.displayName = "Carousel";
