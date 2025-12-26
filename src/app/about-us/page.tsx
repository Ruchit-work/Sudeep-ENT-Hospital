import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import PageTitle from '../components/PageTitle';
import MeetOurDoctors from '../components/MeetOurDoctors';
import { carouselPresets } from '../components/CarouselPresets';
import Link from 'next/link';
import Image from 'next/image';

export default function Aboutus() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Premier ENT Facility in South Gujarat"
      description="Sudeep ENT Hospital, led by Dr. Prayatna Kumar and Dr. Vidhi Gupta, is a premier ENT facility in South Gujarat, specializing in ear, nose, and throat care."
      image="/images/page-titles/1.jpg"
      layout="layout1"
      bgOverlay={true}
      buttons={[
        { text: 'Meet Our Doctors', href: '/doctors-standard', variant: 'primary' },
        { text: 'Our Services', href: '/services', variant: 'white' }
      ]}
    />

    {/* ========================
      About Layout 1
    =========================== */}
    <section className="about-layout1 pt-130 pb-0">
      <div className="container">
        <div className="row mb-40">
          <div className="col-sm-12 col-md-12 col-lg-12">
            <div className="heading-layout2">
              <h3 className="heading__title">Premier ENT Facility in South Gujarat</h3>
            </div>{/* /heading */}
          </div>
        </div>{/* /.row */}
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6">
            <div className="about__Text">
              <p className="mb-30">Sudeep ENT Hospital, led by Dr. Prayatna Kumar and Dr. Vidhi Gupta, is a premier ENT facility in South Gujarat, specializing in ear, nose, and throat care. We have successfully performed over 10,000 surgeries and offer advanced treatments including cochlear implants and skull base surgeries.
              </p>
              <p className="mb-30">Our hospital is equipped with state-of-the-art facilities including modular operation theaters with laminar flow, vertigo lab, and audiology and speech therapy rooms, ensuring comprehensive care for all ENT-related conditions. With locations in Surat, Navsari, and Bardoli, we are committed to providing quality healthcare services.</p>
              <div className="mb-30">
                <Link href="/doctors-standard" className="btn btn__primary btn__outlined btn__rounded">
                  Meet Our Doctors
                </Link>
              </div>
            </div>
          </div>{/* /.col-lg-6 */}
          <div className="col-sm-12 col-md-12 col-lg-6">
            <div className="video-banner" style={{ maxWidth: '500px', marginLeft: 'auto' }}>
              <Image src="/images/about/1.jpg" alt="about" width={500} height={400} quality={100} />
              <a className="video__btn video__btn-white popup-video" href="https://www.youtube.com/watch?v=nrJtHemSPW4">
                <div className="video__player">
                  <i className="fa fa-play"></i>
                </div>
              </a>
            </div>{/* /.video-banner */}
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.About Layout 1 */}

    {/* ======================
    Features Layout 1
    ========================= */}
    <section className="features-layout1 pt-130 pb-50" style={{ position: 'relative' }}>
      <div className="bg-img"><Image src="/images/background/2.jpg" alt="background" fill quality={100} style={{ objectFit: 'cover' }} /></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row mb-40">
          <div className="col-sm-12 col-md-12 col-lg-5">
            <div className="heading__layout2">
              <h3 className="heading__title">Sudeep ENT Hospital Has Touched The Lives Of Over 1000+ Patients & Providing Expert ENT Care In South Gujarat.</h3>
            </div>
          </div>{/* /col-lg-5 */}
          <div className="col-sm-12 col-md-12 col-lg-5 offset-lg-1">
            <p className="heading__desc font-weight-bold">Sudeep ENT Hospital has been providing exceptional ENT care in South Gujarat, offering innovative solutions and specialized medical services. With over 10,000 successful surgeries and expert ENT specialists, we actively participate in numerous initiatives aimed at creating sustainable change for patients!
            </p>
            <div className="d-flex flex-wrap align-items-center mt-40 mb-30">
              <Link href="/appointment" className="btn btn__primary btn__rounded mr-30">
                <span>Make Appointment</span>
                <i className="icon-arrow-right"></i>
              </Link>
              <a href="#" className="btn btn__secondary btn__link">
                <i className="icon-arrow-right icon-filled"></i>
                <span>Our Core Values</span>
              </a>
            </div>
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
        <div className="row">
          {/* Feature item #1 */}
          <div className="col-sm-6 col-md-6 col-lg-3">
            <div className="feature-item">
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-heart"></i>
                  <i className="icon-heart feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-doctor"></i>
                  <i className="icon-doctor feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-ambulance"></i>
                  <i className="icon-ambulance feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-drugs"></i>
                  <i className="icon-drugs feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-first-aid-kit"></i>
                  <i className="icon-first-aid-kit feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-hospital"></i>
                  <i className="icon-hospital feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-expenses"></i>
                  <i className="icon-expenses feature__overlay-icon"></i>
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
              <div className="feature__content">
                <div className="feature__icon">
                  <i className="icon-bandage"></i>
                  <i className="icon-bandage feature__overlay-icon"></i>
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
            <p className="font-weight-bold mb-0">Serve the community by improving the quality of life through better health.
              We have put protocols to protect our patients and staff while continuing to provide medically necessary
              care.
              <a href="#" className="color-secondary">
                <span>Contact Us For More Information</span> <i className="icon-arrow-right"></i>
              </a>
            </p>
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.Features Layout 1 */}

    {/* ======================
     Work Process 
    ========================= */}
    <section className="work-process work-process-carousel pt-130 pb-0 bg-overlay bg-overlay-secondary" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-img" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -2 }}>
        <Image src="/images/banners/1.jpg" alt="background" fill quality={100} style={{ objectFit: 'cover' }} />
      </div>
      <div className="bg-overlay-secondary-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(33, 51, 96, 0.93)', zIndex: -1 }}></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row heading-layout2">
          <div className="col-12 mb-30">
            <h2 className="heading__subtitle color-primary">Caring For The Health Of You And Your Family.</h2>
          </div>{/* /.col-12 */}
          <div className="col-sm-12 col-md-12 col-lg-6 col-xl-5">
            <h3 className="heading__title color-white mb-40">We Provide All Aspects Of Medical Practice For Your Whole Family!
            </h3>
          </div>{/* /.col-xl-5 */}
          <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6 offset-xl-1">
            <p className="heading__desc font-weight-bold color-gray mb-30">We will work with you to develop individualised
              care
              plans, including
              management of chronic diseases. If we cannot assist, we can provide referrals or advice about the type of
              practitioner you require. We treat all enquiries sensitively and in the strictest confidence.
            </p>
            <div className="row">
              <div className="col-6">
                <ul className="list-items list-items-layout2 list-items-light list-unstyled">
                  <li>Fractures and dislocations</li>
                  <li>Desensitisation injections</li>
                  <li>Desensitisation injections</li>
                </ul>
              </div>
              <div className="col-6">
                <ul className="list-items list-items-layout2 list-items-light list-unstyled">
                  <li>Health Assessments</li>
                  <li>High Quality Care</li>
                </ul>
              </div>
            </div>
          </div>{/* /.col-xl-6 */}
        </div>{/* /.row */}
        <div className="row">
          <div className="col-12">
            <div className="carousel-container mt-90">
              <Carousel {...carouselPresets.process}>
                {/* process item #1 */}
                <div className="process-item">
                  <span className="process__number">01</span>
                  <div className="process__icon">
                    <i className="icon-health-report"></i>
                  </div>{/* /.process__icon */}
                  <h4 className="process__title">Fill In Our Medical Application</h4>
                  <p className="process__desc">Medcity offers low-cost health coverage for adults with limited income, you
                    can
                    enroll.</p>
                  <Link href="/doctors-timetable" className="btn btn__secondary btn__link">
                    <span>Doctors' Timetable</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                </div>{/* /.process-item */}
                {/* process-item #2 */}
                <div className="process-item">
                  <span className="process__number">02</span>
                  <div className="process__icon">
                    <i className="icon-dna"></i>
                  </div>{/* /.process__icon */}
                  <h4 className="process__title">Review Your Family Medical History</h4>
                  <p className="process__desc">Regular health exams can help find all the problems, also can find it early
                    chances.</p>
                  <Link href="/appointment" className="btn btn__secondary btn__link">
                    <span>Start A Check Up</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                </div>{/* /.process-item */}
                {/* process-item #3 */}
                <div className="process-item">
                  <span className="process__number">03</span>
                  <div className="process__icon">
                    <i className="icon-medicine"></i>
                  </div>{/* /.process__icon */}
                  <h4 className="process__title">Choose Between Our Care Programs</h4>
                  <p className="process__desc">We have protocols to protect our patients while continuing to provide
                    necessary
                    care.</p>
                  <Link href="/services" className="btn btn__secondary btn__link">
                    <span>Explore Programs</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                </div>{/* /.process-item */}
                {/* process-item #4 */}
                <div className="process-item">
                  <span className="process__number">04</span>
                  <div className="process__icon">
                    <i className="icon-stethoscope"></i>
                  </div>{/* /.process__icon */}
                  <h4 className="process__title">Introduce You To Highly Qualified Doctors</h4>
                  <p className="process__desc">Our administration and support staff have exceptional skills and trained to
                    assist you. </p>
                  <Link href="/doctors-grid" className="btn btn__secondary btn__link">
                    <span>Meet Our Doctors</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                </div>{/* /.process-item */}
                {/* process-item #5 */}
                <div className="process-item">
                  <span className="process__number">05</span>
                  <div className="process__icon">
                    <i className="icon-heart"></i>
                  </div>{/* /.process__icon */}
                  <h4 className="process__title">Get Quality Healthcare Services</h4>
                  <p className="process__desc">Experience comprehensive medical care with our state-of-the-art facilities and expert medical team dedicated to your well-being.</p>
                  <Link href="/contact-us" className="btn btn__secondary btn__link">
                    <span>Contact Us</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                </div>{/* /.process-item */}
              </Carousel>
            </div>
          </div>{/* /.col-12 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
      <div className="cta bg-primary">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-sm-12 col-md-2 col-lg-2">
              <Image src="/images/icons/alert.png" alt="alert" width={200} height={200} quality={100} />
            </div>{/* /.col-lg-2 */}
            <div className="col-sm-12 col-md-7 col-lg-7">
              <h4 className="cta__title">True Healthcare For Your Family!</h4>
              <p className="cta__desc">Serve the community by improving the quality of life through better health. We have
                put protocols to protect our patients and staff while continuing to provide medically necessary care.
              </p>
            </div>{/* /.col-lg-7 */}
            <div className="col-sm-12 col-md-3 col-lg-3">
              <Link href="/appointment" className="btn btn__secondary btn__secondary-style2 btn__rounded mr-30">
                <span>Healthcare Programs</span>
                <i className="icon-arrow-right"></i>
              </Link>
            </div>{/* /.col-lg-3 */}
          </div>{/* /.row */}
        </div>{/* /.container */}
      </div>{/* /.cta */}
    </section>{/* /.Work Process */}

    {/* ======================
      Team
    ========================= */}
    <MeetOurDoctors />

    {/* ========================
      Footer
      ========================== */}
      <Footer />
    </>
  );
}
