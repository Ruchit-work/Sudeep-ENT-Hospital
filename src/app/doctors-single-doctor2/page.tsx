import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';
import Image from 'next/image';

export default function Doctorssingledoctor2() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Dr. Prayatna Kumar"
      image="/images/background/6.jpg"
      layout="layout5"
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: 'Doctors' },
        { label: 'Dr. Prayatna Kumar' }
      ]}
    />

    <section className="pt-120 pb-80">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-4">
            <aside className="sidebar has-marign-right">
              <div className="widget widget-member">
                <div className="member mb-0">
                  <div className="member__img" style={{ position: 'relative', width: '100%', height: 'auto', aspectRatio: '4/5', overflow: 'hidden' }}>
                    <Image src="/images/doctor/PrayatnaKumar.jpg" alt="Dr. Prayatna Kumar" fill quality={100} style={{ objectFit: 'cover' }} />
                  </div>{/* /.member-img */}
                  <div className="member__info">
                    <h5 className="member__name"><Link href="/doctors-single-doctor2">Dr. Prayatna Kumar</Link></h5>
                    <p className="member__job">M.S. E.N.T. | Head & Neck Surgeon</p>
                    <p className="member__desc">A highly experienced young ENT doctor who has completed rigorous education & training in Cochlear Implants, Skull Base & Endoscopic Surgery.</p>
                    <div className="mt-15">
                      <a href="tel:+919327057640" className="phone__number" style={{ fontSize: '14px' }}>
                        <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                      </a>
                    </div>
                    <div className="mt-20 d-flex flex-wrap justify-content-between align-items-center">
                      <ul className="social-icons list-unstyled mb-0">
                        <li><a href="https://www.facebook.com/p/Sudeep-Hospital-100057388901502/" target="_blank" rel="noopener noreferrer" className="facebook"><i className="fab fa-facebook-f"></i></a></li>
                        <li><a href="https://www.instagram.com/sudeephospital/?hl=en" target="_blank" rel="noopener noreferrer" className="instagram"><i className="fab fa-instagram"></i></a></li>
                        <li><a href="tel:+919327057640" className="phone"><i className="fas fa-phone-alt"></i></a></li>
                      </ul>{/* /.social-icons */}
                    </div>
                  </div>{/* /.member-info */}
                </div>{/* /.member */}
              </div>{/* /.widget-member */}
              <div className="widget widget-help bg-overlay bg-overlay-primary-gradient">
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
                    <li><span>Monday - Friday</span><span>8.00 - 7:00 pm</span></li>
                    <li><span>Saturday</span><span>9.00 - 10:00 pm</span></li>
                    <li><span>Sunday</span><span>10.00 - 12:00 pm</span></li>
                  </ul>
                </div>{/* /.widget-content */}
              </div>{/* /.widget-schedule */}
            </aside>{/* /.sidebar */}
          </div>{/* /.col-lg-4 */}
          <div className="col-sm-12 col-md-12 col-lg-8">
            <div className="text-block mb-50">
              <h5 className="text-block__title">Biography</h5>
              <p className="text-block__desc mb-20 font-weight-bold color-secondary">Dr. Prayatna Kumar is a highly experienced young ENT doctor who has completed rigorous education & training in Cochlear Implants, Skull Base & Endoscopic Surgery.</p>
            </div>{/* /.text-block */}
            <ul className="details-list list-unstyled mb-60">
              <li>
                <h5 className="details__title">Education</h5>
                <div className="details__content">
                  <p className="mb-10"><strong>M.S. E.N.T.</strong><br />V.N.S.G.U., Surat</p>
                  <p className="mb-0"><strong>M.B.B.S.</strong><br />V.N.S.G.U., Surat</p>
                </div>
              </li>
              <li>
                <h5 className="details__title">Experience</h5>
                <div className="details__content">
                  <p className="mb-0"><strong>7 years</strong> of Experience</p>
                </div>
              </li>
              <li>
                <h5 className="details__title">Specialisation</h5>
                <div className="details__content">
                  <ul className="list-items list-items-layout2 list-unstyled mb-0">
                    <li>Cochlear Implant</li>
                    <li>Nasal Endoscopy</li>
                    <li>Skull Base</li>
                  </ul>
                </div>
              </li>
              <li>
                <h5 className="details__title">Contact</h5>
                <div className="details__content">
                  <p className="mb-5">
                    <a href="tel:+919327057640" className="phone__number">
                      <i className="icon-phone"></i> <span>+91 93270-57-640</span>
                    </a>
                  </p>
                  <p className="mb-0">
                    <a href="mailto:info@sudeepenthospital.com">
                      <i className="icon-email"></i> <span>info@sudeepenthospital.com</span>
                    </a>
                  </p>
                </div>
              </li>
            </ul>
            <div className="text-block mb-50">
              <h5 className="text-block__title">Doctor’s Services</h5>
              <p className="text-block__desc mb-20">He actively participates in clinical research trials and has been
                published in peer reviewed journals such as the Journal of the State Medical Society and Baylor
                University Medical Center’s Proceedings. At Hahnemann Hospital in conjunction with Drexel University,
                where he received extensive training in coronary as well as peripheral interventions and limb salvage
                procedures.
              </p>
            </div>{/* /.text-block */}
            <div className="text-block mb-50">
              <h5 className="text-block__title">Awards And Honours</h5>
              <p className="text-block__desc mb-20">Sudeep ENT Hospital is recognized as a premier ENT facility in South Gujarat, providing outstanding care and treatment for ear, nose, and throat conditions. With over 10,000 successful surgeries, we have touched the lives of thousands of patients, providing comprehensive ENT care including cochlear implants, skull base surgery, and vertigo treatment. Our commitment to excellence in ENT medicine continues to improve outcomes for patients across the region.
              </p>
            </div>{/* /.text-block */}
            <div className="fancybox-layout2">
              <div className="row">
                <div className="col-sm-6">
                  {/* fancybox item #1 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-diploma"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Excellence in ENT Care</h4>
                      <p className="fancybox__desc">Recognized for outstanding ENT services in South Gujarat</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
                <div className="col-sm-6">
                  {/* fancybox item #2 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-diploma"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Cochlear Implant Excellence</h4>
                      <p className="fancybox__desc">Pioneering cochlear implant surgeries in the region</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
                <div className="col-sm-6">
                  {/* fancybox item #3 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-diploma"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Patient Care Recognition</h4>
                      <p className="fancybox__desc">Acknowledged for exceptional patient care and treatment</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
                <div className="col-sm-6">
                  {/* fancybox item #4 */}
                  <div className="fancybox-item d-flex">
                    <div className="fancybox__icon">
                      <i className="icon-diploma"></i>
                    </div>{/* /.fancybox__icon */}
                    <div className="fancybox__content">
                      <h4 className="fancybox__title">Advanced ENT Surgery</h4>
                      <p className="fancybox__desc">Expertise in skull base and endoscopic ENT surgery</p>
                    </div>{/* /.fancybox-content */}
                  </div>{/* /.fancybox-item */}
                </div>{/* /.col-sm-6 */}
              </div>{/* /.row */}
            </div>{/* /.fancybox-layout2 */}
            <div className="text-block mb-40">
              <h5 className="text-block__title">Medical Education</h5>
              <p className="text-block__desc mb-20">Dr. Prayatna Kumar is an expert in ENT surgery with specialization in head and neck procedures. He has completed rigorous education and training in Cochlear Implants, Skull Base & Endoscopic Surgery, making him a highly experienced ENT specialist.
              </p>
            </div>{/* /.text-block */}
            <div className="timeline-wrapper mb-60">
              {/* Timeline Item #1 */}
              <div className="timeline-item d-flex">
                <span className="timeline__year">M.S.</span>
                <div className="timeline__body">
                  <h4 className="timeline__title">M.S. E.N.T.</h4>
                  <p className="timeline__desc mb-0">Master of Surgery in Ear, Nose, and Throat - V.N.S.G.U., Surat
                  </p>
                </div>{/* /.timeline__body */}
              </div>{/* /.timeline-item */}
              {/* Timeline Item #2 */}
              <div className="timeline-item d-flex">
                <span className="timeline__year">M.B.B.S.</span>
                <div className="timeline__body">
                  <h4 className="timeline__title">M.B.B.S.</h4>
                  <p className="timeline__desc mb-0">Bachelor of Medicine, Bachelor of Surgery - V.N.S.G.U., Surat
                  </p>
                </div>{/* /.timeline__body */}
              </div>{/* /.timeline-item */}
              {/* Timeline Item #3 */}
              <div className="timeline-item d-flex">
                <span className="timeline__year">Specialist</span>
                <div className="timeline__body">
                  <h4 className="timeline__title">Head & Neck Surgeon</h4>
                  <p className="timeline__desc mb-0">Expert in ENT surgery with specialization in head and neck procedures. Highly experienced in Cochlear Implants, Skull Base Surgery, and Endoscopic Surgery.
                  </p>
                </div>{/* /.timeline__body */}
              </div>{/* /.timeline-item */}
            </div>{/* /.timeline-wrapper */}
            <div className="text-block mb-40">
              <h5 className="text-block__title">Doctor’s Skills</h5>
              <p className="text-block__desc mb-20">He completed his Internal Medicine Residency at the University of
                Alabama in Birmingham, AL where he was selected as a Chief Internal Medicine Resident. He then went to
                LSU Medical School in New Orleans where he was an Honors Program Graduate and finished in the top
                quartile of his graduating class.
              </p>
            </div>{/* /.text-block */}
          </div>{/* /.col-lg-8 */}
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
