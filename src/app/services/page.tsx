import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import PageTitle from '../components/PageTitle';
import MeetOurDoctors from '../components/MeetOurDoctors';
import { carouselPresets } from '../components/CarouselPresets';
import Link from 'next/link';
import Image from 'next/image';

export default function Services() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Comprehensive ENT Care Solutions"
      subtitle="Expert ENT Services for Your Health"
      description="Sudeep ENT Hospital provides comprehensive ear, nose, and throat care services including cochlear implants, skull base surgery, and vertigo treatment."
      image="/images/page-titles/2.jpg"
      layout="layout1"
      bgOverlay={true}
      buttons={[
        { text: 'Meet Our Doctors', href: '/doctors-standard', variant: 'secondary' },
        { text: 'More About Us', href: '/about-us', variant: 'secondary', outlined: true }
      ]}
    />

    {/* ========================
        Services Layout 1
    =========================== */}
    <section className="services-layout1 pt-130">
      <div className="bg-img"><Image src="/images/background/2.jpg" alt="background" width={1920} height={600} quality={100} /></div>
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6 offset-lg-3">
            <div className="heading text-center mb-60">
              <h2 className="heading__subtitle">Comprehensive ENT Care Solutions</h2>
              <h3 className="heading__title">Expert ENT Services for Your Health</h3>
            </div>{/* /.heading */}
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
        <div className="row">
          {/* service item #1 */}
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="service-item">
              <div className="service__icon">
                <i className="icon-head"></i>
                <i className="icon-head"></i>
              </div>{/* /.service__icon */}
              <div className="service__content">
                <h4 className="service__title">Ear Care</h4>
                <p className="service__desc">Comprehensive treatments for various ear conditions, utilizing advanced techniques to ensure optimal hearing health and ear care.
                </p>
                <ul className="list-items list-items-layout1 list-unstyled">
                  <li>Hearing Loss Treatment</li>
                  <li>Ear Infection Management</li>
                  <li>Ear Surgery</li>
                </ul>
                <Link href="/services-single" className="btn btn__secondary btn__outlined btn__rounded">
                  <span>Read More</span>
                  <i className="icon-arrow-right"></i>
                </Link>
              </div>{/* /.service__content */}
            </div>{/* /.service-item */}
          </div>{/* /.col-lg-4 */}
          {/* service item #2 */}
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="service-item">
              <div className="service__icon">
                <i className="icon-sneeze"></i>
                <i className="icon-sneeze"></i>
              </div>{/* /.service__icon */}
              <div className="service__content">
                <h4 className="service__title">Nose Care</h4>
                <p className="service__desc">Specialized services addressing nasal issues, from common allergies to complex surgeries for optimal nasal health.
                </p>
                <ul className="list-items list-items-layout1 list-unstyled">
                  <li>Sinus Treatment</li>
                  <li>Nasal Surgery</li>
                  <li>Allergy Management</li>
                </ul>
                <Link href="/services-single" className="btn btn__secondary btn__outlined btn__rounded">
                  <span>Read More</span>
                  <i className="icon-arrow-right"></i>
                </Link>
              </div>{/* /.service__content */}
            </div>{/* /.service-item */}
          </div>{/* /.col-lg-4 */}
          {/* service item #3 */}
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="service-item">
              <div className="service__icon">
                <i className="icon-inhalator"></i>
                <i className="icon-inhalator"></i>
              </div>{/* /.service__icon */}
              <div className="service__content">
                <h4 className="service__title">Throat Care</h4>
                <p className="service__desc">Expert care for throat-related ailments, ensuring effective diagnosis and treatment for all throat conditions.
                </p>
                <ul className="list-items list-items-layout1 list-unstyled">
                  <li>Voice Disorders</li>
                  <li>Throat Surgery</li>
                  <li>Swallowing Disorders</li>
                </ul>
                <Link href="/services-single" className="btn btn__secondary btn__outlined btn__rounded">
                  <span>Read More</span>
                  <i className="icon-arrow-right"></i>
                </Link>
              </div>{/* /.service__content */}
            </div>{/* /.service-item */}
          </div>{/* /.col-lg-4 */}
          {/* service item #4 */}
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="service-item">
              <div className="service__icon">
                <i className="icon-head"></i>
                <i className="icon-head"></i>
              </div>{/* /.service__icon */}
              <div className="service__content">
                <h4 className="service__title">Cochlear Implant</h4>
                <p className="service__desc">Advanced cochlear implant surgeries to restore hearing in patients with severe to profound hearing loss.
                </p>
                <ul className="list-items list-items-layout1 list-unstyled">
                  <li>Cochlear Implant Surgery</li>
                  <li>Hearing Rehabilitation</li>
                  <li>Post-Implant Care</li>
                </ul>
                <Link href="/services-single" className="btn btn__secondary btn__outlined btn__rounded">
                  <span>Read More</span>
                  <i className="icon-arrow-right"></i>
                </Link>
              </div>{/* /.service__content */}
            </div>{/* /.service-item */}
          </div>{/* /.col-lg-4 */}
          {/* service item #5 */}
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="service-item">
              <div className="service__icon">
                <i className="icon-brain"></i>
                <i className="icon-brain"></i>
              </div>{/* /.service__icon */}
              <div className="service__content">
                <h4 className="service__title">Skull Base Surgery</h4>
                <p className="service__desc">Specialized skull base surgeries for complex ENT conditions requiring advanced surgical expertise.
                </p>
                <ul className="list-items list-items-layout1 list-unstyled">
                  <li>Skull Base Tumors</li>
                  <li>Complex ENT Surgeries</li>
                  <li>Advanced Surgical Techniques</li>
                </ul>
                <Link href="/services-single" className="btn btn__secondary btn__outlined btn__rounded">
                  <span>Read More</span>
                  <i className="icon-arrow-right"></i>
                </Link>
              </div>{/* /.service__content */}
            </div>{/* /.service-item */}
          </div>{/* /.col-lg-4 */}
          {/* service item #6 */}
          <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="service-item">
              <div className="service__icon">
                <i className="icon-brain"></i>
                <i className="icon-brain"></i>
              </div>{/* /.service__icon */}
              <div className="service__content">
                <h4 className="service__title">Vertigo Treatment</h4>
                <p className="service__desc">Specialized vertigo lab for diagnosing and treating balance disorders with state-of-the-art equipment.
                </p>
                <ul className="list-items list-items-layout1 list-unstyled">
                  <li>Vertigo Diagnosis</li>
                  <li>Balance Disorders</li>
                  <li>Vestibular Rehabilitation</li>
                </ul>
                <Link href="/services-single" className="btn btn__secondary btn__outlined btn__rounded">
                  <span>Read More</span>
                  <i className="icon-arrow-right"></i>
                </Link>
              </div>{/* /.service__content */}
            </div>{/* /.service-item */}
          </div>{/* /.col-lg-4 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.Services Layout 1 */}

    {/* ======================
    Features Layout 2
    ========================= */}
    <section className="features-layout2 pt-130 bg-overlay bg-overlay-primary" style={{ position: 'relative' }}>
      <div className="bg-img"><Image src="/images/background/2.jpg" alt="background" fill quality={100} style={{ objectFit: 'cover' }} /></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-8 offset-lg-1">
            <div className="heading__layout2 mb-50">
              <h3 className="heading__title color-white">Sudeep ENT Hospital Has Touched The Lives Of Patients & Providing Care for The
                Sickest In Our Community.</h3>
            </div>
          </div>{/* /col-lg-5 */}
        </div>{/* /.row */}
        <div className="row mb-100">
          <div className="col-sm-3 col-md-3 col-lg-1 offset-lg-5">
            <div className="heading__icon">
              <i className="icon-insurance"></i>
            </div>
          </div>{/* /.col-lg-5 */}
          <div className="col-sm-9 col-md-9 col-lg-6">
            <p className="heading__desc font-weight-bold color-white mb-30">Sudeep ENT Hospital has been providing exceptional ENT care in South Gujarat, offering innovative
              solutions and specialized medical services. With over 10,000 successful surgeries and expert ENT specialists, we actively participate in numerous initiatives aimed at creating sustainable change for
              patients!
            </p>
            <a href="#" className="btn btn__white btn__link">
              <i className="icon-arrow-right icon-filled"></i>
              <span>Our Core Values</span>
            </a>
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
        <div className="row">
          {/* Feature item #1 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/1.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-heart"></i>
                </div>
                <h4 className="feature__title">Medical Advices & Check Ups</h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #2 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/2.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-doctor"></i>
                </div>
                <h4 className="feature__title">Trusted Medical Treatment </h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #3 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/3.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-ambulance"></i>
                </div>
                <h4 className="feature__title">Emergency Help Available 24/7</h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #4 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/4.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-drugs"></i>
                </div>
                <h4 className="feature__title">Medical Research Professionals </h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #5 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/5.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-first-aid-kit"></i>
                </div>
                <h4 className="feature__title">Only Qualified Doctors</h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #6 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/6.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-hospital"></i>
                </div>
                <h4 className="feature__title">Cutting Edge <br /> Facility</h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #7 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/7.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-expenses"></i>
                </div>
                <h4 className="feature__title">Affordable Prices For All Patients</h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
          {/* Feature item #8 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__img">
                <Image src="/images/services/8.jpg" alt="service" fill quality={100} style={{ objectFit: 'cover' }} />
              </div>{/* /.feature__img */}
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-bandage"></i>
                </div>
                <h4 className="feature__title">Quality Care For Every Patient</h4>
              </div>{/* /.feature__content */}
              <a href="#" className="btn__link">
                <i className="icon-arrow-right icon-outlined"></i>
              </a>
            </div>{/* /.feature-item */}
          </div>{/* /.col-lg-3 */}
        </div>{/* /.row */}
        <div className="row">
          <div className="col-md-12 col-lg-6 offset-lg-3 text-center">
            <p className="font-weight-bold color-gray mb-0">We hope you will allow us to care for you and strive to be the
              first and best choice for healthcare.
              <a href="#" className="color-secondary">
                <span>Contact Us For More Information</span> <i className="icon-arrow-right"></i>
              </a>
            </p>
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.Features Layout 2 */}

    {/* ======================
      Team
    ========================= */}
    <MeetOurDoctors />

    {/* ==========================
        contact layout 3
    =========================== */}


 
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
