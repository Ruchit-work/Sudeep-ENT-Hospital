import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';
import Image from 'next/image';

export default function Gallery() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Our Gallery"
      image="/images/page-titles/6.jpg"
      layout="layout5"
      bgOverlay={true}
      textCenter={true}
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about-us' },
        { label: 'Our Gallery' }
      ]}
      breadcrumbCenter={true}
    />

    {/* ========================
     gallery layout2
    =========================== */}
    <section className="gallery-layout2 pt-130 pb-90">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6 offset-lg-3 text-center">
            <div className="heading mb-60">
              <h2 className="heading__subtitle">The Best Medical And General Practice Care!</h2>
              <h3 className="heading__title">Providing Medical Care For The Sickest In Our Community.</h3>
            </div>{/* /heading */}
          </div>{/* /.col-lg-6 */}
        </div>{/* /.row */}
        <div className="row">
          {/* {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className="col-sm-6 col-md-4 col-lg-4">
              <div className="gallery-img" style={{ position: 'relative', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '10px', marginBottom: '30px' }}>
                <Link href={`/images/gallery/${num}.jpg`} className="popup-gallery-item"><i className="fas fa-eye"></i></Link>
                <Image src={`/images/gallery/${num}.jpg`} alt={`gallery img ${num}`} fill quality={100} style={{ objectFit: 'cover' }} />
              </div>
            </div>
          ))} */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((num) => (
            <div key={`image${num}`} className="col-sm-6 col-md-4 col-lg-4">
              <div className="gallery-img" style={{ position: 'relative', width: '100%', aspectRatio: '1/1', overflow: 'hidden', borderRadius: '10px', marginBottom: '30px' }}>
                <Link href={`/images/gallery/image${num}.jpeg`} className="popup-gallery-item"><i className="fas fa-eye"></i></Link>
                <Image src={`/images/gallery/image${num}.jpeg`} alt={`gallery img ${num}`} fill quality={100} style={{ objectFit: 'cover' }} />
              </div>
            </div>
          ))}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.gallery layout2 */}

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
