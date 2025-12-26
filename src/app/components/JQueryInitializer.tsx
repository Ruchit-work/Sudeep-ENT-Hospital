'use client';

import { useEffect } from 'react';

export default function JQueryInitializer() {
  useEffect(() => {
    // Wait for jQuery and plugins to be loaded
    const initializePlugins = (): boolean => {
      if (typeof window === 'undefined' || !(window as any).jQuery) {
        return false;
      }

      const $ = (window as any).jQuery;

      // Check if plugins are available
      if (!$.fn.slick && !$.fn.magnificPopup && !$.fn.niceSelect) {
        return false;
      }

      // Wait for React to finish rendering (increased delay for better compatibility)
      setTimeout(() => {
        try {
          // Initialize Slick Carousel
          $('.slick-carousel').each(function(this: HTMLElement) {
            try {
              if (!$(this).hasClass('slick-initialized')) {
                const slickData = $(this).attr('data-slick');
                if (slickData) {
                  try {
                    const slickOptions = JSON.parse(slickData);
                    $(this).slick(slickOptions);
                  } catch (parseError) {
                    // If JSON parse fails, use default options
                    $(this).slick();
                  }
                } else {
                  $(this).slick();
                }
              }
            } catch (e) {
              console.warn('Slick carousel initialization error:', e);
            }
          });

          // Initialize slider with navs
          $('.slider-with-navs').each(function(this: HTMLElement) {
            try {
              if (!$(this).hasClass('slick-initialized')) {
                $(this).slick({
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  arrows: false,
                  fade: false,
                  dots: true,
                  asNavFor: '.slider-nav'
                });
              }
            } catch (e) {
              console.warn('Slider with navs error:', e);
            }
          });

          // Initialize slider nav
          $('.slider-nav').each(function(this: HTMLElement) {
            try {
              if (!$(this).hasClass('slick-initialized')) {
                $(this).slick({
                  slidesToShow: 3,
                  slidesToScroll: 1,
                  asNavFor: '.slider-with-navs',
                  dots: false,
                  arrows: false,
                  centerMode: false,
                  focusOnSelect: true,
                  infinite: false
                });
              }
            } catch (e) {
              console.warn('Slider nav error:', e);
            }
          });

          // Initialize Popup Video
          $('.popup-video').each(function(this: HTMLElement) {
            try {
              if (typeof $.fn.magnificPopup !== 'undefined') {
                $(this).magnificPopup({
                  mainClass: 'mfp-fade',
                  removalDelay: 0,
                  preloader: false,
                  fixedContentPos: false,
                  type: 'iframe',
                  iframe: {
                    markup: '<div class="mfp-iframe-scaler">' +
                      '<div class="mfp-close"></div>' +
                      '<iframe class="mfp-iframe" frameborder="0" allowfullscreen></iframe>' +
                      '</div>',
                    patterns: {
                      youtube: {
                        index: 'youtube.com/',
                        id: 'v=',
                        src: '//www.youtube.com/embed/%id%?autoplay=1'
                      }
                    },
                    srcAction: 'iframe_src',
                  }
                });
              }
            } catch (e) {
              console.warn('Popup video error:', e);
            }
          });

          // Initialize Popup Gallery
          $('.popup-gallery-item').each(function(this: HTMLElement) {
            try {
              if (typeof $.fn.magnificPopup !== 'undefined') {
                $(this).magnificPopup({
                  type: 'image',
                  tLoading: 'Loading image #%curr%...',
                  mainClass: 'mfp-img-mobile',
                  gallery: {
                    enabled: true,
                    navigateByImgClick: true,
                    preload: [0, 1]
                  },
                  image: {
                    tError: '<a href="%url%">The image #%curr%</a> could not be loaded.'
                  }
                });
              }
            } catch (e) {
              console.warn('Popup gallery error:', e);
            }
          });

          // Initialize NiceSelect
          if (typeof $.fn.niceSelect !== 'undefined') {
            $('select').niceSelect();
          }

          // Initialize other carousels and sliders that might be in .slider containers
          $('.slider .slick-carousel').each(function(this: HTMLElement) {
            try {
              if (!$(this).hasClass('slick-initialized')) {
                const slickData = $(this).attr('data-slick');
                if (slickData) {
                  try {
                    const slickOptions = JSON.parse(slickData);
                    $(this).slick(slickOptions);
                  } catch (parseError) {
                    $(this).slick();
                  }
                } else {
                  $(this).slick();
                }
              }
            } catch (e) {
              console.warn('Slider carousel initialization error:', e);
            }
          });

        } catch (e) {
          console.warn('Plugin initialization error:', e);
        }
      }, 300);
      
      return true;
    };

    // Try to initialize immediately if jQuery is already loaded
    let initialized = false;
    if ((window as any).jQuery) {
      initialized = initializePlugins();
    }
    
    if (!initialized) {
      // Wait for jQuery to load
      const checkJQuery = setInterval(() => {
        if ((window as any).jQuery) {
          const result = initializePlugins();
          if (result) {
            clearInterval(checkJQuery);
          }
        }
      }, 100);

      // Cleanup interval after 10 seconds
      setTimeout(() => clearInterval(checkJQuery), 10000);
    }

    // Re-initialize on window resize (some carousels need this)
    const handleResize = () => {
      if ((window as any).jQuery) {
        const $ = (window as any).jQuery;
        if ($.fn.slick) {
          $('.slick-initialized').each(function(this: HTMLElement) {
            try {
              $(this).slick('setPosition');
            } catch (e) {
              // Ignore errors
            }
          });
        }
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return null;
}

