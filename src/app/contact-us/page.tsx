import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import { carouselPresets } from '../components/CarouselPresets';
import Link from 'next/link';
import Image from 'next/image';

export default function Contactus() {
  return (
    <>
      <Header />
      {/* /.Header */}

    {/* ========================= 
            Google Map
    =========================  */}
    <section className="google-map py-0">
      <iframe 
        frameBorder="0" 
        height="500" 
        width="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.1234567890123!2d73.1033236!3d21.1161188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be067cf96c2564b%3A0x8ff409b0cfda0f5b!2sSudeep%20E.N.T%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"></iframe>
    </section>{/* /.GoogleMap */}

    {/* ==========================
        contact layout 1
    =========================== */}
    <section className="contact-layout1 pt-0 mt--100">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="contact-panel d-flex flex-wrap">
              <form className="contact-panel__form" method="post"  id="contactForm">
                <div className="row">
                  <div className="col-sm-12">
                    <h4 className="contact-panel__title">How Can We Help? </h4>
                    <p className="contact-panel__desc mb-30">Please feel welcome to contact our friendly reception staff
                      with any general or medical enquiry. Our doctors will receive or return any urgent calls.
                    </p>
                  </div>
                  <div className="col-sm-6 col-md-6 col-lg-6">
                    <div className="form-group">
                      <i className="icon-user form-group-icon"></i>
                      <input type="text" className="form-control" placeholder="Name" id="contact-name" name="contact-name"
                        required />
                    </div>
                  </div>{/* /.col-lg-6 */}
                  <div className="col-sm-6 col-md-6 col-lg-6">
                    <div className="form-group">
                      <i className="icon-email form-group-icon"></i>
                      <input type="email" className="form-control" placeholder="Email" id="contact-email"
                        name="contact-email" required />
                    </div>
                  </div>{/* /.col-lg-6 */}
                  <div className="col-sm-6 col-md-6 col-lg-6">
                    <div className="form-group">
                      <i className="icon-phone form-group-icon"></i>
                      <input type="text" className="form-control" placeholder="Phone" id="contact-Phone"
                        name="contact-phone" required />
                    </div>
                  </div>{/* /.col-lg-6 */}
                  <div className="col-sm-6 col-md-6 col-lg-6">
                    <div className="form-group">
                      <i className="icon-news form-group-icon"></i>
                      <select className="form-control">
                        <option value="0">Subject</option>
                        <option value="1">Subject 1</option>
                        <option value="2">Subject 1</option>
                      </select>
                    </div>
                  </div>{/* /.col-lg-6 */}
                  <div className="col-12">
                    <div className="form-group">
                      <i className="icon-alert form-group-icon"></i>
                      <textarea className="form-control" placeholder="Message" id="contact-message"
                        name="contact-message"></textarea>
                    </div>
                    <button type="submit" className="btn btn__secondary btn__rounded btn__block btn__xhight mt-10">
                      <span>Submit Request</span> <i className="icon-arrow-right"></i>
                    </button>
                    <div className="contact-result"></div>
                  </div>{/* /.col-lg-12 */}
                </div>{/* /.row */}
              </form>
              <div
                className="contact-panel__info d-flex flex-column justify-content-between bg-overlay bg-overlay-primary-gradient"  style={{ backgroundImage: 'linear-gradient(180deg, #21cDC0F2 19%, #21cdc0 71%)' }}>
                <div className="bg-img"><Image src="/images/banners/1.jpg" alt="banner" width={1200} height={800} quality={100} /></div>
                <div>
                  <h4 className="contact-panel__title color-white">Quick Contacts</h4>
                  <p className="contact-panel__desc font-weight-bold color-white mb-30">Please feel free to contact our
                    friendly staff with any medical enquiry.
                  </p>
                </div>
                <div>
                  <ul className="contact__list list-unstyled mb-30">
                    <li>
                      <i className="icon-phone"></i><a href="tel:+919327057640">Phone: +91 93270-57-640</a>
                    </li>
                    <li>
                      <i className="icon-email"></i><a href="mailto:info@sudeepenthospital.com">Email: info@sudeepenthospital.com</a>
                    </li>
                    <li>
                      <i className="icon-location"></i><a href="#">Surat, City Light | Navsari | Bardoli</a>
                    </li>
                    <li>
                      <i className="icon-clock"></i><span>Surat: Mon - Sat 6:00 PM - 9:00 PM<br />Navsari & Bardoli: Mon - Sat 10:00 AM - 4:00 PM</span>
                    </li>
                  </ul>
                  <a href="#" className="btn btn__white btn__rounded btn__outlined">Contact Us</a>
                </div>
              </div>
            </div>
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.contact layout 1 */}

    {/* ========================
     gallery
    =========================== */}
    <section className="gallery pt-0 pb-90">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <Carousel {...carouselPresets.gallery}>
              <Link href="/images/gallery/image1.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image1.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image2.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image2.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image3.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image3.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image4.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image4.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image5.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image5.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image6.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image6.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image7.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image7.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image8.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image8.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image9.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image9.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image10.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image10.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image11.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image11.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image12.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image12.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image13.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image13.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image14.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image14.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image15.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image15.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image16.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image16.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
              <Link href="/images/gallery/image17.jpeg" className="popup-gallery-item" style={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '12px' }}>
                <Image src="/images/gallery/image17.jpeg" alt="gallery img" fill quality={100} style={{ objectFit: 'cover' }} />
              </Link>
            </Carousel>
          </div>{/* /.col-xl-5 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.gallery 2 */}

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
