'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (e: React.MouseEvent, dropdownName: string) => {
    e.preventDefault();
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  useEffect(() => {
    // Prevent jQuery from manipulating React-managed DOM
    const preventJQueryInterference = () => {
      // Disable jQuery dropdown handlers on React-managed elements
      if (typeof window !== 'undefined' && (window as any).jQuery) {
        const $ = (window as any).jQuery;
        $('.has-dropdown').off('click.dropdown');
      }
    };
    preventJQueryInterference();

    // Handle sticky navbar - remove is-sticky class on page load
    const navbar = document.querySelector('.sticky-navbar');
    if (navbar) {
      navbar.classList.remove('is-sticky');
    }

    // Add sticky behavior on scroll
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const navbar = document.querySelector('.sticky-navbar');
      
      if (navbar) {
        if (scrollTop > 50) {
          navbar.classList.add('is-sticky');
        } else {
          navbar.classList.remove('is-sticky');
        }
      }
    };

    // Check initial scroll position
    handleScroll();

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Hide preloader after page loads
    const timer = setTimeout(() => {
      const preloader = document.querySelector('.preloader');
      if (preloader) {
        (preloader as HTMLElement).style.display = 'none';
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="preloader" style={{ display: 'none' }}>
        <div className="loading"><span></span><span></span><span></span><span></span></div>
      </div>
      <header className="header header-layout1">
        <div className="header-topbar">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-12">
                <div className="d-flex align-items-center justify-content-between">
                  <ul className="contact__list d-flex flex-wrap align-items-center list-unstyled mb-0">
                    <li>
                      <button className="miniPopup-emergency-trigger" type="button">24/7 Emergency</button>
                      <div id="miniPopup-emergency" className="miniPopup miniPopup-emergency text-center">
                        <div className="emergency__icon">
                          <i className="icon-call3"></i>
                        </div>
                        <a href="tel:+919327057640" className="phone__number">
                          <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                        </a>
                        <p>Please feel free to contact our friendly reception staff with any general or medical enquiry.</p>
                        <Link href="/appointment" className="btn btn__secondary btn__link btn__block">
                          <span>Make Appointment</span> <i className="icon-arrow-right"></i>
                        </Link>
                      </div>
                    </li>
                    <li>
                      <i className="icon-phone"></i><a href="tel:+919327057640">Phone: +91 93270-57-640</a>
                    </li>
                    <li>
                      <i className="icon-location"></i><a href="#">Location: Bardoli</a>
                    </li>
                    <li>
                      <i className="icon-clock"></i><Link href="/contact-us">Mon - Sat: 10:00 AM - 4:00 PM</Link>
                    </li>
                  </ul>
                  <ul className="social-icons list-unstyled mb-0">
                    <li><a href="https://www.facebook.com/p/Sudeep-Hospital-100057388901502/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="https://www.instagram.com/sudeephospital/?hl=en" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <nav className="navbar navbar-expand-lg sticky-navbar">
          <div className="container-fluid">
            <Link className="navbar-brand" href="/">
              <Image src="/images/logo/logo-light.png" className="logo-light" alt="logo" width={150} height={50} quality={100} priority />
              <Image src="/images/logo/logo-dark.png" className="logo-dark" alt="logo" width={150} height={50} quality={100} priority />
            </Link>
            <button 
              className="navbar-toggler" 
              type="button"
              onClick={toggleMobileMenu}
            >
              <span className="menu-lines"><span></span></span>
            </button>
            <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'menu-opened' : ''}`} id="mainNavigation">
              <ul className="navbar-nav ml-auto">
                <li className={`nav__item ${pathname === '/' ? 'active' : ''}`}>
                  <Link href="/" className="nav__item-link">
                    Home
                  </Link>
                </li>
                <li className={`nav__item ${pathname?.startsWith('/about-us') ? 'active' : ''}`}>
                  <Link href="/about-us" className="nav__item-link">
                    About Us
                  </Link>
                </li>
                <li className={`nav__item ${pathname?.startsWith('/services') && !pathname?.startsWith('/services-single') ? 'active' : ''}`}>
                  <Link href="/services" className="nav__item-link">
                    Our Services
                  </Link>
                </li>
                <li className={`nav__item ${pathname?.startsWith('/faqs') ? 'active' : ''}`}>
                  <Link href="/faqs" className="nav__item-link">
                    Help & FAQ
                  </Link>
                </li>
                <li className={`nav__item ${pathname?.startsWith('/gallery') ? 'active' : ''}`}>
                  <Link href="/gallery" className="nav__item-link">
                    Our Gallery
                  </Link>
                </li>
                <li className={`nav__item has-dropdown ${pathname?.startsWith('/doctors') ? 'active' : ''} ${openDropdown === 'doctors' ? 'open' : ''}`}>
                  <a 
                    href="#" 
                    onClick={(e) => toggleDropdown(e, 'doctors')}
                    className="dropdown-toggle nav__item-link"
                  >
                    Doctors
                  </a>
                  <ul className={`dropdown-menu ${openDropdown === 'doctors' ? 'show' : ''}`}>
                    <li className="nav__item">
                      <Link href="/doctors-standard" className="nav__item-link">Our Doctors Standard</Link>
                    </li>
                    <li className="nav__item">
                      <Link href="/doctors-single-doctor1" className="nav__item-link">Single Doctor 01</Link>
                    </li>
                    <li className="nav__item">
                      <Link href="/doctors-single-doctor2" className="nav__item-link">Single Doctor 02</Link>
                    </li>
                  </ul>
                </li>
                <li className={`nav__item ${pathname === '/contact-us' ? 'active' : ''}`}>
                  <Link href="/contact-us" className="nav__item-link">Contacts</Link>
                </li>
              </ul>
              <button 
                className="close-mobile-menu d-block d-lg-none"
                onClick={() => setMobileMenuOpen(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="d-none d-xl-flex align-items-center position-relative ml-30">
              <Link href="/appointment" className="btn btn__primary btn__rounded ml-30">
                <i className="icon-calendar"></i>
                <span>Appointment</span>
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

