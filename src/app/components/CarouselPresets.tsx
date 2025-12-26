/**
 * Preset configurations for Carousel component
 * Reduces duplication across pages
 */

export const carouselPresets = {
  // Gallery carousel - 4 items, with arrows
  gallery: {
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
    dots: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  },

  // Team/Doctors carousel - 2 items, no arrows
  team: {
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    dots: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 1 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  },

  // Services carousel - 3 items, with dots
  services: {
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2, arrows: false } },
      { breakpoint: 767, settings: { slidesToShow: 1, arrows: false } },
      { breakpoint: 480, settings: { slidesToShow: 1, arrows: false } }
    ]
  },

  // Testimonials carousel - 3 items, with arrows and dots
  testimonials: {
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
    dots: true,
    infinite: true,
    speed: 500,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 1 } }
    ]
  },

  // Hero slider - single item, fade effect
  hero: {
    slidesToShow: 1,
    arrows: true,
    dots: false,
    fade: true,
    speed: 700,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    className: "m-slides-0"
  },

  // Clients/Partners carousel - 4 items, no arrows
  clients: {
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: false,
    arrows: false,
    dots: false,
    equalHeight: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 2 } }
    ]
  },

  // Process/How it Works carousel - 4 items, loops infinitely
  process: {
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    dots: false,
    equalHeight: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  }
};

