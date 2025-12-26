import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';
import Image from 'next/image';

export default function Doctorsmodern() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Providing Care for The Sickest In Community."
      description="Medcity has been present in Europe since 1990, offering innovative solutions, specializing in medical services for treatment of medical infrastructure."
      image="/images/page-titles/7.jpg"
      layout="layout1"
      bgOverlay={true}
      buttons={[
        { text: 'Make Appointment', href: '/appointment', variant: 'primary' }
      ]}
    />

    {/* ========================
        Team layout 2
    ========================== */}
    <section className="team-layout2 pb-40">
      <div className="container">
        <div className="row">
          {/* Member #1 */}
          <div className="col-sm-6 col-md-6 col-lg-6">
            <div className="member">
              <div className="member__img">
                <Image src="/images/doctor/vidhigupta.jpg" alt="Dr. Vidhi Gupta" width={550} height={500} quality={100} />
              </div>{/* /.member-img */}
              <div className="member__info">
                <h5 className="member__name"><Link href="/doctors-single-doctor1">Dr. Vidhi Gupta</Link></h5>
                <p className="member__job">ENT Specialist</p>
                <p className="member__desc">Experienced ENT specialist dedicated to providing comprehensive ear, nose, and throat care for patients of all ages.</p>
                <div className="mt-20 d-flex flex-wrap justify-content-between align-items-center">
                  <Link href="/doctors-single-doctor1" className="btn btn__secondary btn__link btn__rounded">
                    <span>Read More</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                  <ul className="social-icons list-unstyled mb-0">
                    <li><a href="#" className="facebook"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#" className="twitter"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#" className="phone"><i className="fas fa-phone-alt"></i></a></li>
                  </ul>{/* /.social-icons */}
                </div>
              </div>{/* /.member-info */}
            </div>{/* /.member */}
          </div>{/* /.col-lg-6 */}
          {/* Member #2 */}
          <div className="col-sm-6 col-md-6 col-lg-6">
            <div className="member">
              <div className="member__img">
                <Image src="/images/doctor/PrayatnaKumar.jpg" alt="Dr. Prayatna Kumar" width={550} height={500} quality={100} />
              </div>{/* /.member-img */}
              <div className="member__info">
                <h5 className="member__name"><Link href="/doctors-single-doctor2">Dr. Prayatna Kumar</Link></h5>
                <p className="member__job">ENT Specialist</p>
                <p className="member__desc">Expert ENT surgeon with extensive experience in treating complex ear, nose, and throat conditions.</p>
                <div className="mt-20 d-flex flex-wrap justify-content-between align-items-center">
                  <Link href="/doctors-single-doctor2" className="btn btn__secondary btn__link btn__rounded">
                    <span>Read More</span>
                    <i className="icon-arrow-right"></i>
                  </Link>
                  <ul className="social-icons list-unstyled mb-0">
                    <li><a href="#" className="facebook"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#" className="twitter"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#" className="phone"><i className="fas fa-phone-alt"></i></a></li>
                  </ul>{/* /.social-icons */}
                </div>
              </div>{/* /.member-info */}
            </div>{/* /.member */}
          </div>{/* /.col-lg-6 */}
        </div> {/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.Team layout 2  */}

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
