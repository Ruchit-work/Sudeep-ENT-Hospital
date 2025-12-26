import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      {/* /.Header */}

      <PageTitle
        title="Privacy Policy"
        description="Sudeep ENT Hospital is committed to protecting your privacy and personal information."
        image="/images/page-titles/1.jpg"
        layout="layout1"
        bgOverlay={true}
      />

      {/* ========================
        Privacy Policy Content
      ========================= */}
      <section className="blog-single pt-130 pb-80">
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-12 col-lg-8 offset-lg-2">
              <article className="blog-item">
                <div className="blog__content">
                  <div className="blog__meta d-flex flex-wrap align-items-center mb-20">
                    <span className="blog__meta-date">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  
                  <h2 className="blog__title mb-30">Privacy Policy</h2>
                  
                  <p className="mb-30">
                    At Sudeep ENT Hospital, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>1. Information We Collect</h3>
                  <p className="mb-30">
                    We may collect personal information that you voluntarily provide to us when you:
                  </p>
                  <ul className="list-items list-unstyled mb-30">
                    <li>Schedule an appointment or consultation</li>
                    <li>Contact us through our website or phone</li>
                    <li>Subscribe to our newsletter or updates</li>
                    <li>Fill out forms on our website</li>
                    <li>Interact with our services</li>
                  </ul>
                  <p className="mb-30">
                    The types of personal information we may collect include your name, email address, phone number, medical history (if provided), appointment preferences, and any other information you choose to provide.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>2. How We Use Your Information</h3>
                  <p className="mb-30">
                    We use the information we collect to:
                  </p>
                  <ul className="list-items list-unstyled mb-30">
                    <li>Schedule and manage your appointments</li>
                    <li>Provide medical services and treatment</li>
                    <li>Respond to your inquiries and requests</li>
                    <li>Send you important updates about our services</li>
                    <li>Improve our website and services</li>
                    <li>Comply with legal obligations</li>
                    <li>Maintain medical records as required by law</li>
                  </ul>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>3. Information Sharing and Disclosure</h3>
                  <p className="mb-30">
                    We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                  </p>
                  <ul className="list-items list-unstyled mb-30">
                    <li>With your explicit consent</li>
                    <li>To comply with legal obligations or court orders</li>
                    <li>To protect our rights, privacy, safety, or property</li>
                    <li>With healthcare providers involved in your treatment (with your consent)</li>
                    <li>With service providers who assist us in operating our website and services (under strict confidentiality agreements)</li>
                  </ul>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>4. Data Security</h3>
                  <p className="mb-30">
                    We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>5. Your Rights</h3>
                  <p className="mb-30">
                    You have the right to:
                  </p>
                  <ul className="list-items list-unstyled mb-30">
                    <li>Access and review your personal information</li>
                    <li>Request corrections to inaccurate information</li>
                    <li>Request deletion of your personal information (subject to legal requirements)</li>
                    <li>Opt-out of receiving marketing communications</li>
                    <li>Withdraw consent for data processing (where applicable)</li>
                  </ul>
                  <p className="mb-30">
                    To exercise these rights, please contact us using the information provided in the "Contact Us" section below.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>6. Cookies and Tracking Technologies</h3>
                  <p className="mb-30">
                    Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie preferences through your browser settings.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>7. Third-Party Links</h3>
                  <p className="mb-30">
                    Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>8. Children's Privacy</h3>
                  <p className="mb-30">
                    Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>9. Changes to This Privacy Policy</h3>
                  <p className="mb-30">
                    We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website with a new "Last Updated" date.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>10. Contact Us</h3>
                  <p className="mb-30">
                    If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="mb-30" style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                    <p className="mb-10"><strong>Sudeep ENT Hospital</strong></p>
                    <p className="mb-10">Phone: <a href="tel:+919327057640">+91 93270-57-640</a></p>
                    <p className="mb-10">Email: <a href="mailto:info@sudeepenthospital.com">info@sudeepenthospital.com</a></p>
                    <p className="mb-0">Location: Bardoli, Gujarat, India</p>
                  </div>

                  <div className="blog__footer d-flex flex-wrap align-items-center mt-40">
                    <Link href="/contact-us" className="btn btn__primary btn__rounded">
                      <span>Contact Us</span>
                      <i className="icon-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

