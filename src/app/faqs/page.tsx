import Header from '../components/Header';
import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';
import Image from 'next/image';

export default function Faqs() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="FAQs"
      image="/images/background/6.jpg"
      layout="layout5"
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about-us' },
        { label: 'FAQs' }
      ]}
      titleClassName="my-3"
      breadcrumbClassName="my-3"
      customContent={
          <div className="col-12 d-flex justify-content-between flex-wrap align-items-center">
            <h1 className="pagetitle__heading my-3">FAQs</h1>
            <nav>
              <ol className="breadcrumb my-3">
                <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                <li className="breadcrumb-item"><Link href="/about-us">About</Link></li>
                <li className="breadcrumb-item active" aria-current="page">FAQs</li>
              </ol>
            </nav>
        </div>
      }
    />

    {/* ======================
       FAQ
    ========================= */}
    <section className="faq pt-120 pb-70">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-4">
            <aside className="sidebar has-marign-right">
              <div className="widget widget-help bg-overlay bg-overlay-secondary-gradient"  style={{ backgroundImage: 'linear-gradient(180deg, #061733 19%, #061733 71%)' }}>
                <div className="bg-img" ><Image src="/images/banners/5.jpg" alt="background" width={1200} height={800} quality={100} /></div>
                <div className="widget-content" >
                  <div className="widget__icon">
                    <i className="icon-call3"></i>
                  </div>
                  <h4 className="widget__title">Emergency Cases</h4>
                  <p className="widget__desc">Please feel welcome to contact our friendly reception staff with any general
                    or medical enquiry call us.
                  </p>
                  <a href="tel:+201061245741" className="phone__number">
                    <i className="icon-phone"></i> <span>01061245741</span>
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
          <div className="col-sm-12 col-md-12 col-lg-8" id="accordion">
            <div className="accordion-item opened">
              <div className="accordion__header" data-toggle="collapse" data-target="#collapse3">
                <span className="accordion__title">What Payment Methods Are Available?</span>
              </div>{/* /.accordion-item-header */}
              <div id="collapse3" className="collapse show" data-parent="#accordion">
                <div className="accordion__body">
                  <p>With any financial product that you buy, it is important that you know you are getting the best
                    advice from a reputable company as often</p>
                </div>{/* /.accordion-item-body */}
              </div>
            </div>{/* /.accordion-item */}
            <div className="accordion-item">
              <div className="accordion__header" data-toggle="collapse" data-target="#collapse1">
                <span className="accordion__title">Which Plan Is Right For Me?</span>
              </div>{/* /.accordion-item-header */}
              <div id="collapse1" className="collapse" data-parent="#accordion">
                <div className="accordion__body">
                  <p>With any financial product that you buy, it is important that you know you are getting the best
                    advice from a reputable company as often</p>
                </div>{/* /.accordion-item-body */}
              </div>
            </div>{/* /.accordion-item */}
            <div className="accordion-item">
              <div className="accordion__header" data-toggle="collapse" data-target="#collapse2">
                <span className="accordion__title">Do I have to commit to a contract?</span>
              </div>{/* /.accordion-item-header */}
              <div id="collapse2" className="collapse" data-parent="#accordion">
                <div className="accordion__body">
                  <p>With any financial product that you buy, it is important that you know you are getting the best
                    advice from a reputable company as often</p>
                </div>{/* /.accordion-item-body */}
              </div>
            </div>{/* /.accordion-item */}
            <div className="accordion-item">
              <div className="accordion__header" data-toggle="collapse" data-target="#collapse5">
                <span className="accordion__title">Any contracts or commitments?</span>
              </div>{/* /.accordion-item-header */}
              <div id="collapse5" className="collapse" data-parent="#accordion">
                <div className="accordion__body">
                  <p>With any financial product that you buy, it is important that you know you are getting the best
                    advice from a reputable company as often</p>
                </div>{/* /.accordion-item-body */}
              </div>
            </div>{/* /.accordion-item */}
           
      
          </div>{/* /.col-lg-8 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.FAQ */}

                

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
