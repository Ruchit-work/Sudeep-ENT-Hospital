import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import MeetOurDoctors from '../components/MeetOurDoctors';
import Link from 'next/link';
import Image from 'next/image';

export default function Servicessingle() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Comprehensive ENT Services"
      description="Sudeep ENT Hospital offers expert ear, nose, and throat care with advanced treatments including cochlear implants, skull base surgery, and comprehensive ENT diagnostics."
      image="/images/page-titles/3.jpg"
      layout="layout2"
      bgOverlay={true}
      textCenter={true}
      icon="icon-head"
      scrollDown={true}
    />

    <section id="content" className=" pb-80">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-8">
            <div className="text-block mb-50">
              <p className="text-block__desc mb-20 font-weight-bold color-secondary">Sudeep ENT Hospital is a premier ENT facility in South Gujarat, specializing in comprehensive ear, nose, and throat care. Led by Dr. Prayatna Kumar and Dr. Vidhi Gupta, we have successfully performed over 1000+ surgeries and offer advanced treatments including cochlear implants, skull base surgery, and vertigo treatment.</p>
              <div className="mb-50" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                {/* <Image src="/images/banners/7.jpg" alt="ENT Services" width={1200} height={675} quality={100} style={{ borderRadius: '15px' }} /> */}
              </div>
              <p className="text-block__desc mb-20">Our hospital is equipped with state-of-the-art facilities including modular operation theaters with laminar flow, vertigo lab, and audiology and speech therapy rooms. Our expert ENT specialists work with a dedicated team of healthcare professionals to provide comprehensive care for all ENT-related conditions, ensuring optimal patient outcomes.</p>
              <p className="text-block__desc mb-20">We are committed to providing quality healthcare services across our locations in Surat, Navsari, and Bardoli. Our patient-centered approach focuses on individualized care plans, utilizing the latest medical technologies and evidence-based treatments to address various ear, nose, and throat conditions.</p>
            </div>{/* /.text-block */}

            <ul className="list-items list-unstyled mb-60 pl-40">
              <li>Hearing Loss Treatment – Our ENT specialists conduct comprehensive hearing evaluations and provide advanced treatments including hearing aids, cochlear implants, and surgical interventions for various hearing disorders.</li>
              <li>Nasal and Sinus Disorders – We diagnose and treat a wide range of nasal conditions including sinusitis, nasal polyps, deviated septum, and allergies using both medical and surgical approaches.</li>
              <li>Throat and Voice Disorders – Our team provides expert care for voice disorders, swallowing difficulties, throat infections, and laryngeal conditions with state-of-the-art diagnostic and treatment facilities.</li>
            </ul>
            <div className="widget-plan mb-60">
              <div className="widget__body">
                <h5 className="widget__title">Our ENT Services</h5>
                <p>At Sudeep ENT Hospital, we offer comprehensive ENT care with highly qualified specialists who bring extensive experience in treating various ear, nose, and throat conditions. Our team is dedicated to providing personalized care tailored to each patient's needs.
                </p>
                <div className="row">
                  <div className="col-sm-12 col-md-6">
                    <div className="plan__items">
                      <ul className="list-items list-items-layout2 list-unstyled mb-0">
                        <li>Ear Care & Hearing Services</li>
                        <li>Nasal & Sinus Treatment</li>
                        <li>Throat & Voice Care</li>
                      </ul>
                    </div>
                  </div>{/* /.col-md-6 */}
                  <div className="col-sm-12 col-md-6">
                    <div className="plan__items">
                      <ul className="list-items list-items-layout2 list-unstyled mb-0">
                        <li>Cochlear Implant Surgery</li>
                        <li>Skull Base Surgery</li>
                        <li>Vertigo & Balance Treatment</li>
                      </ul>
                    </div>
                  </div>{/* /.col-md-6 */}
                </div>{/* /.row */}
              </div>{/* /.widget__body */}
              <div className="widget__footer d-flex flex-wrap justify-content-between align-items-center">
                <div className="plan__price">Expert Care<span className="period"> Available</span></div>
                <div className="d-flex align-items-center">
                  <Link href="/appointment" className="btn btn__secondary btn__rounded mr-30">
                    <span>Book Appointment</span> <i className="icon-arrow-right"></i>
                  </Link>
                  <Link href="/services" className="btn btn__primary btn__link">
                    <i className="icon-arrow-right icon-filled"></i> <span>View All Services</span>
                  </Link>
                </div>
              </div>{/* /.widget__footer */}
            </div>{/* /.widget-plan */}
            <div className="text-block mb-50">
              <h5 className="text-block__title">Our Core Values</h5>
              <p className="text-block__desc mb-20">Today the hospital is recognised as a world renowned institution, not
                only providing outstanding care and treatment, but improving the outcomes for all through a
                comprehensive medical research. For over 20 years, our hospital has touched lives of millions of people,
                and provide care and treatment for the sickest in our community including rehabilitation and aged care.
              </p>
            </div>{/* /.text-block */}
            <div className="fancybox-layout1">
              <div className="row">
                <div className="col-sm-6">
                  {/* fancybox item #1 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-heart"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Medical Check Ups</h4>
                      <p className="fancybox__desc">Recognised as a world renowned institution, you can consult any of our
                        doctors by visiting our clinic.</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
                <div className="col-sm-6">
                  {/* fancybox item #2 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-doctor"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Medical Treatment</h4>
                      <p className="fancybox__desc">Free or low cost coverage adults with limited income recognised as a
                        world renowned institution.</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
                <div className="col-sm-6">
                  {/* fancybox item #3 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-call3"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Emergency Help 24/7 </h4>
                      <p className="fancybox__desc">Contact our reception staff with any medical enquiry any time for low
                        cost coverage adults.</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
                <div className="col-sm-6">
                  {/* fancybox item #4 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-drugs"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Research Professionals </h4>
                      <p className="fancybox__desc">All medical aspects practice for family, our reception staff with any
                        medical enquiry any time.</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
              </div>{/* /.row */}
            </div>{/* /.fancybox-layout1 */}
            <div className="text-block mb-50">
              <h5 className="text-block__title">ENT Health Tips & Information</h5>
              <p className="text-block__desc mb-20">We help create a personalized care plan that addresses your specific ENT condition. Our team is here to answer all of your questions and address your concerns. We provide comprehensive ENT care with a focus on patient education, preventive care, and evidence-based treatments to ensure the best possible outcomes for all our patients.
              </p>
            </div>{/* /.text-block */}
            <div id="accordion" className="mb-70">
              <div className="accordion-item opened">
                <div className="accordion__header" data-toggle="collapse" data-target="#collapse3">
                  <span className="accordion__title">What ENT conditions do you treat?</span>
                </div>{/* /.accordion-item-header */}
                <div id="collapse3" className="collapse show" data-parent="#accordion">
                  <div className="accordion__body">
                    <p>We treat a comprehensive range of ENT conditions including hearing loss, ear infections, sinusitis, nasal polyps, throat disorders, voice problems, vertigo, balance disorders, and complex conditions requiring cochlear implants or skull base surgery.</p>
                  </div>{/* /.accordion-item-body */}
                </div>
              </div>{/* /.accordion-item */}
              <div className="accordion-item">
                <div className="accordion__header" data-toggle="collapse" data-target="#collapse1">
                  <span className="accordion__title">Do you perform cochlear implant surgery?</span>
                </div>{/* /.accordion-item-header */}
                <div id="collapse1" className="collapse" data-parent="#accordion">
                  <div className="accordion__body">
                    <p>Yes, we specialize in cochlear implant surgery and have extensive experience in performing these advanced procedures. Our team provides comprehensive pre-operative evaluation, surgical intervention, and post-operative rehabilitation services.</p>
                  </div>{/* /.accordion-item-body */}
                </div>
              </div>{/* /.accordion-item */}
              <div className="accordion-item">
                <div className="accordion__header" data-toggle="collapse" data-target="#collapse2">
                  <span className="accordion__title">What are your consultation hours?</span>
                </div>{/* /.accordion-item-header */}
                <div id="collapse2" className="collapse" data-parent="#accordion">
                  <div className="accordion__body">
                    <p>We have multiple locations with different hours: Surat (City Light) - Mon-Sat 6:00 PM - 9:00 PM, Navsari - Mon-Sat 10:00 AM - 4:00 PM, and Bardoli - Mon-Sat 10:00 AM - 4:00 PM. Please call +91 93270-57-640 to schedule an appointment.</p>
                  </div>{/* /.accordion-item-body */}
                </div>
              </div>{/* /.accordion-item */}
              <div className="accordion-item">
                <div className="accordion__header" data-toggle="collapse" data-target="#collapse4">
                  <span className="accordion__title">Do you have emergency services?</span>
                </div>{/* /.accordion-item-header */}
                <div id="collapse4" className="collapse" data-parent="#accordion">
                  <div className="accordion__body">
                    <p>Yes, we provide 24/7 emergency ENT services. For urgent ENT conditions, please contact us at +91 93270-57-640. Our emergency team is available to assist with critical ENT emergencies.</p>
                  </div>{/* /.accordion-item-body */}
                </div>
              </div>{/* /.accordion-item */}
              <div className="accordion-item">
                <div className="accordion__header" data-toggle="collapse" data-target="#collapse5">
                  <span className="accordion__title">What facilities do you have?</span>
                </div>{/* /.accordion-item-header */}
                <div id="collapse5" className="collapse" data-parent="#accordion">
                  <div className="accordion__body">
                    <p>Our hospital is equipped with state-of-the-art facilities including modular operation theaters with laminar flow, vertigo lab, audiology and speech therapy rooms, and advanced diagnostic equipment for comprehensive ENT care.</p>
                  </div>{/* /.accordion-item-body */}
                </div>
              </div>{/* /.accordion-item */}
            </div>{/* /#accordion */}

            <div className="text-block mb-50">
              <h5 className="text-block__title">Our ENT Services Overview</h5>
              <p className="text-block__desc mb-20">Sudeep ENT Hospital provides comprehensive ENT care with a focus on advanced surgical techniques and patient-centered treatment. Our team of expert ENT specialists, led by Dr. Prayatna Kumar and Dr. Vidhi Gupta, is dedicated to providing the highest quality care for all ear, nose, and throat conditions.
              </p>
            </div>{/* /.text-block */}
            <div className="row">
              <div className="collg-12 col-md-6">
                <div className="pricing-widget-layout1 mb-70">
                  <h5 className="pricing__title">ENT Diagnostic Services</h5>
                  <ul className="pricing__list list-unstyled mb-0">
                    <li><span>Hearing Evaluation & Audiometry</span><span className="price">Available</span></li>
                    <li><span>Nasal Endoscopy</span><span className="price">Available</span></li>
                    <li><span>Vertigo & Balance Testing</span><span className="price">Available</span></li>
                    <li><span>Voice & Swallowing Assessment</span><span className="price">Available</span></li>
                    <li><span>CT Scan & Imaging</span><span className="price">Available</span></li>
                    <li><span>Allergy Testing</span><span className="price">Available</span></li>
                  </ul>
                </div>
              </div>{/* /.col-md-6 */}
              <div className="collg-12 col-md-6">
                <div className="pricing-widget-layout2 mb-70">
                  <h5 className="pricing__title">ENT Treatment Services</h5>
                  <ul className="pricing__list list-unstyled mb-0">
                    <li><span>Cochlear Implant Surgery</span><span className="price">Available</span></li>
                    <li><span>Skull Base Surgery</span><span className="price">Available</span></li>
                    <li><span>Endoscopic Sinus Surgery</span><span className="price">Available</span></li>
                    <li><span>Ear Surgery & Tympanoplasty</span><span className="price">Available</span></li>
                    <li><span>Throat & Voice Surgery</span><span className="price">Available</span></li>
                    <li><span>Vertigo Treatment & Rehabilitation</span><span className="price">Available</span></li>
                  </ul>
                </div>
              </div>{/* /.col-md-6 */}
            </div>{/* /.row */}
            {/* ======================
                 Team
             ========================= */}
            <MeetOurDoctors className="pt-0 pb-30" />
          </div>{/* /.col-lg-8 */}
          <div className="col-sm-12 col-md-12 col-lg-4">
            <aside className="sidebar has-marign-left sticky-top">
              <div className="widget widget-services">
                <h5 className="widget__title">ENT Services</h5>
                <div className="widget-content">
                  <ul className="list-unstyled mb-0">
                    <li><Link href="/services"><span>Ear Care</span><i className="icon-arrow-right"></i></Link></li>
                    <li><Link href="/services"><span>Nose Care</span><i className="icon-arrow-right"></i></Link></li>
                    <li><Link href="/services"><span>Throat Care</span><i className="icon-arrow-right"></i></Link></li>
                    <li><Link href="/services"><span>Cochlear Implant</span><i className="icon-arrow-right"></i></Link></li>
                    <li><Link href="/services"><span>Skull Base Surgery</span><i className="icon-arrow-right"></i></Link></li>
                    <li><Link href="/services"><span>Vertigo Treatment</span><i className="icon-arrow-right"></i></Link></li>
                  </ul>
                </div>{/* /.widget-content */}
              </div>{/* /.widget-services */}
              <div className="widget widget-help bg-overlay bg-overlay-secondary-gradient">
                <div className="bg-img"><Image src="/images/banners/5.jpg" alt="background" width={1200} height={800} quality={100} /></div>
                <div className="widget-content">
                  <div className="widget__icon">
                    <i className="icon-call3"></i>
                  </div>
                  <h4 className="widget__title">Emergency Cases</h4>
                  <p className="widget__desc">Please feel welcome to contact our friendly reception staff with any general
                    or medical enquiry call us.
                  </p>
                  <a href="tel:+919327057640" className="phone__number">
                    <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                  </a>
                </div>{/* /.widget-content */}
              </div>{/* /.widget-help */}
              <div className="widget widget-schedule">
                <div className="widget-content">
                  <div className="widget__icon">
                    <i className="icon-charity2"></i>
                  </div>
                  <h4 className="widget__title">Opening Hours</h4>
                  <ul className="time__list list-unstyled mb-0">
                    <li><span>Surat (City Light)</span><span>Mon-Sat: 6:00 PM - 9:00 PM</span></li>
                    <li><span>Navsari</span><span>Mon-Sat: 10:00 AM - 4:00 PM</span></li>
                    <li><span>Bardoli</span><span>Mon-Sat: 10:00 AM - 4:00 PM</span></li>
                  </ul>
                </div>{/* /.widget-content */}
              </div>{/* /.widget-schedule */}
              <div className="widget widget-reports">
                <a href="#" className="btn btn__primary btn__block">
                  <i className="icon-pdf-file"></i>
                  <span>2020 Patient Reports</span>
                </a>
              </div>
            </aside>{/* /.sidebar */}
          </div>{/* /.col-lg-4 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
