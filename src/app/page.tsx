import Header from './components/Header';
import Footer from './components/Footer';
import Carousel from './components/Carousel';
import { carouselPresets } from './components/CarouselPresets';
import CountUpNumber from './components/CountUpNumber';
import TestimonialCard from './components/TestimonialCard';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <Header />
      
      {/* Slider Section */}
      <section className="slider" style={{ padding: '0', minHeight: '600px', position: 'relative', height: '100vh' }}>
        <Carousel {...carouselPresets.hero}>
          <div className="slide-item align-v-h" style={{
            backgroundImage: 'url(/images/sliders/1.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            minHeight: '600px',
            height: '100vh',
            position: 'relative'
          }}>
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
              <div className="row align-items-center">
                <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6">
                  <div className="slide__content" style={{ paddingRight: '40px' }}>
                    <h2 className="slide__title" style={{ 
                      fontSize: '56px', 
                      fontWeight: 700, 
                      color: '#0e204d', 
                      marginBottom: '25px', 
                      lineHeight: '1.2',
                      fontFamily: 'Quicksand, sans-serif'
                    }}>
                      Best ENT & Cochlear Implant Care in Surat, Gujarat
                    </h2>
                    <p className="slide__desc" style={{ 
                      fontSize: '17px', 
                      color: '#4a5568', 
                      marginBottom: '50px', 
                      lineHeight: '1.7',
                      fontFamily: 'Roboto, sans-serif'
                    }}>
                      Premier ENT facility in South Gujarat with over 1000+ successful surgeries. Expert care in cochlear implants, skull base surgery, and comprehensive ENT treatments.
                    </p>
                    <ul className="features-list list-unstyled mb-0 d-flex flex-wrap" style={{ gap: '30px', justifyContent: 'flex-start' }}>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-heart" style={{ fontSize: '36px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Examination</h3>
                      </li>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-medicine" style={{ fontSize: '36px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Prescription</h3>
                      </li>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-heart2" style={{ fontSize: '36px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Cardiogram</h3>
                      </li>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-blood-test" style={{ fontSize: '36px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Blood Pressure</h3>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="slide-item align-v-h" style={{
            backgroundImage: 'url(/images/sliders/2.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            minHeight: '600px',
            height: '100vh',
            position: 'relative'
          }}>
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
              <div className="row align-items-center">
                <div className="col-sm-12 col-md-12 col-lg-6 col-xl-6">
                  <div className="slide__content" style={{ paddingRight: '40px' }}>
                    <h2 className="slide__title" style={{ 
                      fontSize: '56px', 
                      fontWeight: 700, 
                      color: '#0e204d', 
                      marginBottom: '25px', 
                      lineHeight: '1.2',
                      fontFamily: 'Quicksand, sans-serif'
                    }}>
                      Premier ENT Facility in South Gujarat
                    </h2>
                    <p className="slide__desc" style={{ 
                      fontSize: '17px', 
                      color: '#4a5568', 
                      marginBottom: '50px', 
                      lineHeight: '1.7',
                      fontFamily: 'Roboto, sans-serif'
                    }}>
                      Our hospital is equipped with state-of-the-art facilities including modular operation theaters with laminar flow, vertigo lab, and audiology and speech therapy rooms, ensuring comprehensive care for all ENT-related conditions. With locations in Surat, Navsari, and Bardoli, we are committed to providing quality healthcare services.
                    </p>
                    <ul className="features-list list-unstyled mb-0 d-flex flex-wrap" style={{ gap: '30px', justifyContent: 'flex-start' }}>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-head" style={{ fontSize: '40px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Ear Care</h3>
                      </li>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-head" style={{ fontSize: '40px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Cochlear Implant</h3>
                      </li>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-brain" style={{ fontSize: '40px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>ENT Surgery</h3>
                      </li>
                      <li className="feature-item" style={{ textAlign: 'center', flex: '0 0 auto' }}>
                        <div className="feature__icon" style={{ 
                          width: '90px', 
                          height: '90px', 
                          borderRadius: '50%', 
                          border: '2px solid #213360', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          margin: '0 auto 12px', 
                          background: '#fff',
                          transition: 'all 0.3s ease'
                        }}>
                          <i className="icon-doctor" style={{ fontSize: '40px', color: '#213360' }}></i>
                        </div>
                        <h3 className="feature__title" style={{ 
                          fontSize: '15px', 
                          fontWeight: 600, 
                          color: '#0e204d', 
                          margin: 0,
                          fontFamily: 'Quicksand, sans-serif',
                          textTransform: 'none'
                        }}>Expert Doctors</h3>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Carousel>
      </section>

      {/* Stats Section */}
      <section className="stats-layout1 pt-30 pb-30" style={{ background: 'linear-gradient(135deg, #21cdc0 0%, #0e204d 100%)' }}>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-4 col-lg-4">
              <div className="stat-item text-center" style={{ padding: '25px 15px' }}>
                <div className="stat__icon mb-15" style={{ fontSize: '36px', color: '#fff', marginBottom: '15px' }}>
                  <i className="icon-doctor"></i>
                </div>
                <h2 className="stat__number" style={{ fontSize: '36px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                  <CountUpNumber end={2} duration={1500} />
                </h2>
                <p className="stat__desc" style={{ fontSize: '16px', color: '#fff', margin: 0 }}>Expert Doctors</p>
              </div>
            </div>
            <div className="col-sm-12 col-md-4 col-lg-4">
              <div className="stat-item text-center" style={{ padding: '25px 15px' }}>
                <div className="stat__icon mb-15" style={{ fontSize: '36px', color: '#fff', marginBottom: '15px' }}>
                  <i className="icon-scissors"></i>
                </div>
                <h2 className="stat__number" style={{ fontSize: '36px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                  <CountUpNumber end={1000} duration={2000} suffix="+" />
                </h2>
                <p className="stat__desc" style={{ fontSize: '16px', color: '#fff', margin: 0 }}>Successful Surgeries</p>
              </div>
            </div>
            <div className="col-sm-12 col-md-4 col-lg-4">
              <div className="stat-item text-center" style={{ padding: '25px 15px' }}>
                <div className="stat__icon mb-15" style={{ fontSize: '36px', color: '#fff', marginBottom: '15px' }}>
                  <i className="icon-location"></i>
                </div>
                <h2 className="stat__number" style={{ fontSize: '36px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                  <CountUpNumber end={3} duration={1500} />
                </h2>
                <p className="stat__desc" style={{ fontSize: '16px', color: '#fff', margin: 0 }}>Hospital Locations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info py-0">
        <div className="container">
          <div className="row row-no-gutter boxes-wrapper">
            <div className="col-sm-12 col-md-4">
              <div className="contact-box d-flex">
                <div className="contact__icon">
                  <i className="icon-call3"></i>
        </div>
                <div className="contact__content">
                  <h2 className="contact__title">Emergency Cases</h2>
                  <p className="contact__desc">Please feel free to contact our friendly reception staff with any general or
                    medical enquiry.</p>
                  <a href="tel:+919327057640" className="phone__number">
                    <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-4">
              <div className="contact-box d-flex">
                <div className="contact__icon">
                  <i className="icon-health-report"></i>
                </div>
                <div className="contact__content">
                  <h2 className="contact__title">Doctors Timetable</h2>
                  <p className="contact__desc">Qualified doctors available six days a week, view our timetable to make an
                    appointment.</p>
                  <Link href="/doctors-timetable" className="btn btn__white btn__outlined btn__rounded">
                    <span>View Timetable</span><i className="icon-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-4">
              <div className="contact-box d-flex">
                <div className="contact__icon">
                  <i className="icon-heart2"></i>
                </div>
                <div className="contact__content">
                  <h2 className="contact__title">Opening Hours</h2>
                  <ul className="time__list list-unstyled mb-0">
                    <li><span>Monday - Saturday</span><span>10:00 AM - 4:00 PM</span></li>
                    <li><span>Sunday</span><span>Closed</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-layout1 pb-0">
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
                <ul className="list-items list-unstyled mb-30">
                  <li>Over 10,000 Successful Surgeries</li>
                  <li>Expert ENT Specialists - Dr. Prayatna Kumar & Dr. Vidhi Gupta
                  </li>
                  <li>Advanced Cochlear Implant & Skull Base Surgery
                  </li>
                </ul>
                <div className="mb-30">
                  <Link href="/doctors-standard" className="btn btn__secondary btn__rounded">
                    <span>Meet Our Doctors</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>{/* /.col-lg-6 */}
            <div className="col-sm-12 col-md-12 col-lg-6">
              <div style={{ maxWidth: '500px', marginLeft: 'auto' }}>
                <Image src="/images/about/2.jpg" alt="about" width={500} height={400} quality={100} style={{ borderRadius: '15px' }} />
              </div>
            </div>{/* /.col-lg-6 */}
          </div>{/* /.row */}
        </div>{/* /.container */}
      </section>

      {/* Services Section */}
      <section className="services-layout1 services-carousel" style={{ position: 'relative' }}>
        <div className="bg-img" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
          <Image src="/images/background/2.jpg" alt="background" fill quality={100} style={{ objectFit: 'cover' }} />
        </div>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-6 offset-lg-3">
              <div className="heading text-center mb-60">
                <h2 className="heading__subtitle">Comprehensive ENT Care Solutions</h2>
                <h3 className="heading__title">Expert ENT Services for Your Health</h3>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Carousel {...carouselPresets.services}>
                <div className="service-item">
                  <div className="service__icon">
                    <i className="icon-head"></i>
                    <i className="icon-head"></i>
                  </div>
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
                  </div>
                </div>
                <div className="service-item">
                  <div className="service__icon">
                    <i className="icon-sneeze"></i>
                    <i className="icon-sneeze"></i>
                  </div>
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
                  </div>
                </div>
                <div className="service-item">
                  <div className="service__icon">
                    <i className="icon-inhalator"></i>
                    <i className="icon-inhalator"></i>
                  </div>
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
                  </div>
                </div>
                <div className="service-item">
                  <div className="service__icon">
                    <i className="icon-head"></i>
                    <i className="icon-head"></i>
                  </div>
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
                  </div>
                </div>
                <div className="service-item">
                  <div className="service__icon">
                    <i className="icon-brain"></i>
                    <i className="icon-brain"></i>
                  </div>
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
                  </div>
                </div>
                <div className="service-item">
                  <div className="service__icon">
                    <i className="icon-brain"></i>
                    <i className="icon-brain"></i>
                  </div>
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
                  </div>
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-layout1 pt-130 pb-80" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-12">
              <div className="heading text-center mb-60">
                <h2 className="heading__subtitle" style={{ color: '#21cdc0', fontSize: '16px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px' }}>What Say Our Patients!</h2>
                <h3 className="heading__title" style={{ fontSize: '42px', fontWeight: 700, color: '#0e204d', marginBottom: '15px' }}>Patient Reviews</h3>
                <p style={{ fontSize: '16px', color: '#4a5568', maxWidth: '600px', margin: '0 auto' }}>Read what our patients have to say about their experience at Sudeep ENT Hospital</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <Carousel {...carouselPresets.testimonials}>
                <TestimonialCard
                  text="I had left ear discharge and took treatment from Dr. Prayatna Kumar. He gave me the best medicine and good suggestions. Thank you Dr. Prayatna Kumar."
                  author="Raju Kevath"
                  initials="RK"
                />
                <TestimonialCard
                  text="Hospital staff is helpful and professional. Doctor provided clear and good guidance for surgery. My daughter's adenoid surgery was done here and after a month she is good and the result is also very good."
                  author="Shailesh Mistry"
                  initials="SM"
                />
                <TestimonialCard
                  text="My ear surgery was done here. Sir gave me the best medicine and suggestions. Thank you sir."
                  author="Sunil Choudhary"
                  initials="SC"
                />
                <TestimonialCard
                  text="Sudeep Hospital provides excellent ENT care. The doctor is very knowledgeable, kind and listens patiently to all concerns. Treatment was very effective and staff were helpful and supportive."
                  author="Surbhi Chaudhari"
                  initials="SC"
                />
                <TestimonialCard
                  text="Very good experience at Sudeep ENT Hospital. Doctor and team are supportive and caring."
                  author="Pragnesh Patel"
                  initials="PP"
                />
                <TestimonialCard
                  text="Amazing service by all staff. Highly recommended hospital for nose, ear and throat. Thank you sir and all staff."
                  author="Abdul Haroshi"
                  initials="AH"
                />
              </Carousel>
            </div>
          </div>
          <div className="row mt-50">
            <div className="col-12 text-center">
              <a href="https://www.google.com/search?q=sudeep+ent+hospital" target="_blank" rel="noopener noreferrer" className="btn btn__primary btn__rounded" style={{ 
                padding: '15px 40px',
                fontSize: '16px',
                fontWeight: 600,
                boxShadow: '0 5px 20px rgba(33, 205, 192, 0.3)',
                transition: 'all 0.3s ease'
              }}>
                <span>View More Reviews on Google</span>
                <i className="icon-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA Section */}
      <section className="cta bg-primary pt-50 pb-50" style={{ backgroundColor: '#21cdc0 !important' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-sm-12 col-md-12 col-lg-8">
              <h4 className="cta__title color-white mb-0" style={{ fontSize: '28px', color: '#fff !important' }}>
                Make An Appointment To Visit Our Doctor
              </h4>
              <p className="cta__desc color-white mb-0" style={{ color: '#fff', marginTop: '10px' }}>
                To book an appointment with our ENT specialists, please contact us using the phone number or email below.
              </p>
            </div>
            <div className="col-sm-12 col-md-12 col-lg-4 text-right">
              <div style={{ marginBottom: '15px' }}>
                <a href="tel:+919327057640" className="btn btn__white btn__rounded" style={{ marginRight: '10px' }}>
                  <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                </a>
              </div>
              <div>
                <a href="mailto:info@sudeepenthospital.com" className="btn btn__white btn__outlined btn__rounded">
                  <i className="icon-email"></i> <span>info@sudeepenthospital.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
