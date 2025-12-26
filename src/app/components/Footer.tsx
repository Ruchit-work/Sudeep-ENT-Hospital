import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-primary">
          <div className="container">
            <div className="row">
              <div className="col-sm-12 col-md-12 col-lg-3">
                <div className="footer-widget-about">
                  <Image src="/images/logo/logo-light.png" alt="logo" className="mb-30" width={150} height={50} quality={100} />
                  <p className="color-gray">Our goal is to deliver quality of care in a courteous, respectful, and
                    compassionate manner. We hope you will allow us to care for you and strive to be the first and best
                    choice for your family healthcare.
                  </p>
                  <Link href="/appointment" className="btn btn__primary btn__primary-style2 btn__link">
                    <span>Make Appointment</span> <i className="icon-arrow-right"></i>
                  </Link>
                </div>
              </div>
              <div className="col-sm-6 col-md-6 col-lg-3 offset-lg-1">
                <div className="footer-widget-nav">
                  <h6 className="footer-widget__title">Links</h6>
                  <nav>
                    <ul className="list-unstyled">
                      <li><Link href="/about-us">About Us</Link></li>
                      <li><a href="#">Our CLinic</a></li>
                      <li><a href="#">Our Doctors</a></li>
                      <li><a href="#">News & Media</a></li>
                      <li><Link href="/appointment">Appointments</Link></li>
                    </ul>
                  </nav>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-4">
                <div className="footer-widget-contact">
                  <h6 className="footer-widget__title color-heading">Quick Contacts</h6>
                  <ul className="contact-list list-unstyled">
                    <li>If you have any questions or need help, feel free to contact with our team.</li>
                    <li>
                      <a href="tel:+919327057640" className="phone__number">
                        <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                      </a>
                    </li>
                    <li className="color-body">
                      <strong>Surat, City Light:</strong> Mon - Sat 6:00 PM - 9:00 PM<br />
                      <strong>Navsari:</strong> Mon - Sat 10:00 AM - 4:00 PM<br />
                      <strong>Bardoli:</strong> Mon - Sat 10:00 AM - 4:00 PM<br />
                      <a href="mailto:info@sudeepenthospital.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                        <i className="icon-email"></i> info@sudeepenthospital.com
                      </a>
                    </li>
                  </ul>
                  <div className="d-flex align-items-center">
                    <Link href="/contact-us" className="btn btn__primary btn__link mr-30">
                      <i className="icon-arrow-right"></i> <span>Get Directions</span>
                    </Link>
                    <ul className="social-icons list-unstyled mb-0">
                      <li><a href="https://www.facebook.com/p/Sudeep-Hospital-100057388901502/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a></li>
                      <li><a href="https://www.instagram.com/sudeephospital/?hl=en" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-secondary">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-sm-12 col-md-6 col-lg-6">
                <span className="fz-14">&copy; {new Date().getFullYear()} Sudeep ENT Hospital, All Rights Reserved.</span>
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6">
                <nav>
                  <ul className="list-unstyled footer__copyright-links d-flex flex-wrap justify-content-end mb-0">
                    <li><Link href="/terms-and-conditions">Terms & Conditions</Link></li>
                    <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <button id="scrollTopBtn"><i className="fas fa-long-arrow-alt-up"></i></button>
    </>
  );
}

