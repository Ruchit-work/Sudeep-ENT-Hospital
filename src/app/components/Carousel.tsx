'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

interface CarouselProps {
  children: ReactNode[];
  slidesToShow?: number;
  slidesToScroll?: number;
  autoplay?: boolean;
  autoplaySpeed?: number;
  arrows?: boolean;
  dots?: boolean;
  fade?: boolean;
  infinite?: boolean;
  speed?: number;
  equalHeight?: boolean; // If true, all slides have same height, if false, natural height
  responsive?: {
    breakpoint: number;
    settings: {
      slidesToShow: number;
      slidesToScroll?: number;
      arrows?: boolean;
      dots?: boolean;
    };
  }[];
  className?: string;
  asNavFor?: string; // For synced carousels
  navFor?: string; // For navigation carousel
}

export default function Carousel({
  children,
  slidesToShow = 1,
  slidesToScroll = 1,
  autoplay = false,
  autoplaySpeed = 3000,
  arrows = true,
  dots = false,
  fade = false,
  infinite = true,
  speed = 500,
  equalHeight = false, // Default to natural height
  responsive = [],
  className = '',
  asNavFor,
  navFor,
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesVisible, setSlidesVisible] = useState(slidesToShow);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [navCarousel, setNavCarousel] = useState<any>(null);

  // Handle responsive breakpoints
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      let newSlidesToShow = slidesToShow;

      // Sort responsive breakpoints by breakpoint value (largest first)
      const sortedResponsive = [...responsive].sort((a, b) => b.breakpoint - a.breakpoint);

      for (const breakpoint of sortedResponsive) {
        if (width <= breakpoint.breakpoint) {
          newSlidesToShow = breakpoint.settings.slidesToShow;
          break;
        }
      }

      setSlidesVisible(newSlidesToShow);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [slidesToShow, responsive]);

  // Sync with navigation carousel
  useEffect(() => {
    if (navFor && typeof window !== 'undefined') {
      const navElement = document.querySelector(navFor);
      if (navElement) {
        // Listen for custom events from nav carousel
        const handleNavChange = (e: Event) => {
          const customEvent = e as CustomEvent;
          setCurrentIndex(customEvent.detail.index);
        };
        navElement.addEventListener('carouselChange', handleNavChange as EventListener);
        return () => {
          navElement.removeEventListener('carouselChange', handleNavChange as EventListener);
        };
      }
    }
  }, [navFor]);

  // Notify parent carousel when this one changes (for asNavFor)
  useEffect(() => {
    if (asNavFor && typeof window !== 'undefined') {
      const parentElement = document.querySelector(asNavFor);
      if (parentElement) {
        parentElement.dispatchEvent(
          new CustomEvent('carouselChange', { detail: { index: currentIndex } })
        );
      }
    }
  }, [currentIndex, asNavFor]);

  // Autoplay
  useEffect(() => {
    if (autoplay && children.length > slidesVisible) {
      autoplayRef.current = setInterval(() => {
        goToNext();
      }, autoplaySpeed);

      return () => {
        if (autoplayRef.current) {
          clearInterval(autoplayRef.current);
        }
      };
    }
  }, [autoplay, autoplaySpeed, currentIndex, children.length, slidesVisible]);

  const totalSlides = children.length;
  // Calculate number of positions we can navigate to (one dot per position, not per page)
  // For 6 items showing 3 at a time: positions 0, 1, 2, 3 (4 dots total)
  const maxIndex = infinite ? totalSlides : Math.max(0, totalSlides - slidesVisible);

  const goToSlide = (index: number) => {
    if (infinite) {
      setCurrentIndex(index);
    } else {
      setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
    }
  };

  const goToNext = () => {
    if (infinite) {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    } else {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }
  };

  const goToPrev = () => {
    if (infinite) {
      setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    } else {
      setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }
  };

  const getTransform = () => {
    if (fade) return `translateX(0)`;
    // Calculate transform: move by slide width * currentIndex
    // Each slide is (100% / totalSlides) of track width
    // Track width is (totalSlides / slidesVisible) * 100% of container
    // Transform percentage is relative to track width
    // Move by: currentIndex * (100 / totalSlides) % of track
    const slideWidthPercentOfTrack = 100 / totalSlides;
    const transformPercent = -(currentIndex * slideWidthPercentOfTrack);
    return `translateX(${transformPercent}%)`;
  };

  return (
    <div className={`carousel-wrapper ${className}`} ref={containerRef} style={{ position: 'relative', width: '100%', height: fade ? '100%' : 'auto' }}>
      <div
        className="carousel-container"
        style={{
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          height: fade ? '100%' : 'auto',
          minHeight: fade ? '600px' : 'auto',
        }}
      >
        <div
          className="carousel-track"
          style={{
            display: fade ? 'block' : 'flex',
            transition: fade ? 'none' : `transform ${speed}ms ease-in-out`,
            transform: getTransform(),
            width: fade ? '100%' : `${(totalSlides / slidesVisible) * 100}%`,
            paddingRight: fade ? 0 : '0px', // No padding needed, gap handles spacing
            height: fade ? '100%' : equalHeight ? '100%' : 'auto',
            position: fade ? 'relative' : 'static',
            minHeight: fade ? '600px' : 'auto',
            alignItems: fade ? 'stretch' : equalHeight ? 'stretch' : 'flex-start',
            gap: fade ? 0 : '20px',
          }}
        >
          {children.map((child, index) => {
            // Calculate slide width: each slide should be 1/slidesVisible of the container width
            // Track width = (totalSlides / slidesVisible) * 100% of container
            // To get slide width as % of track: (100 / slidesVisible) / (totalSlides / slidesVisible) = 100 / totalSlides
            // This ensures each slide is exactly 1/slidesVisible of the container width
            const slideWidthPercent = fade ? 100 : (100 / totalSlides);
            
            return (
              <div
                key={index}
                className="carousel-slide"
                style={{
                  width: fade ? '100%' : `${slideWidthPercent}%`,
                  flexShrink: 0,
                  opacity: fade ? (index === currentIndex ? 1 : 0) : 1,
                  position: fade ? 'absolute' : 'relative',
                  left: fade ? 0 : 'auto',
                  top: fade ? 0 : 'auto',
                  right: fade ? 0 : 'auto',
                  bottom: fade ? 0 : 'auto',
                  height: fade ? '100%' : equalHeight ? '100%' : 'auto',
                  alignSelf: fade ? 'stretch' : equalHeight ? 'stretch' : 'stretch',
                  zIndex: fade ? (index === currentIndex ? 2 : 1) : 'auto',
                  transition: fade ? 'opacity 0.7s linear' : 'none',
                  pointerEvents: fade ? (index === currentIndex ? 'auto' : 'none') : 'auto',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ 
                  width: '100%', 
                  height: equalHeight ? '100%' : 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: equalHeight ? '1 1 0' : '0 0 auto',
                  minHeight: equalHeight ? '100%' : 'auto'
                }}>
                  {child}
                </div>
              </div>
            );
          })}
        </div>

        {arrows && (
          <>
            <button
              className="carousel-arrow carousel-arrow-prev"
              onClick={goToPrev}
              aria-label="Previous slide"
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                background: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                color: '#213360',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#213360';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.color = '#213360';
              }}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              className="carousel-arrow carousel-arrow-next"
              onClick={goToNext}
              aria-label="Next slide"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                background: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                color: '#213360',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#213360';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.color = '#213360';
              }}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </>
        )}

        {dots && (
          <div
            className="carousel-dots"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              marginTop: '20px',
            }}
          >
            {Array.from({ length: infinite ? totalSlides : maxIndex + 1 }).map((_, index) => {
              // Each dot represents a position (currentIndex)
              // For 6 items showing 3: positions 0, 1, 2, 3 (4 dots)
              const isActive = infinite 
                ? (index === (currentIndex % totalSlides))
                : index === currentIndex;
              
              return (
                <button
                  key={index}
                  className={`carousel-dot ${isActive ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: 'none',
                    background: isActive ? '#21cdc0' : '#ccc',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

