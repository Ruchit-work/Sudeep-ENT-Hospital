import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';

export default function TermsAndConditions() {
  return (
    <>
      <Header />
      {/* /.Header */}

      <PageTitle
        title="Terms and Conditions"
        description="Please read these terms and conditions carefully before using our website and services."
        image="/images/page-titles/1.jpg"
        layout="layout1"
        bgOverlay={true}
      />

      {/* ========================
        Terms and Conditions Content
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
                  
                  <h2 className="blog__title mb-30">Terms and Conditions</h2>
                  
                  <p className="mb-30">
                    Welcome to Sudeep ENT Hospital. These Terms and Conditions govern your use of our website and services. By accessing or using our website, you agree to be bound by these terms. If you do not agree with any part of these terms, please do not use our services.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>1. Acceptance of Terms</h3>
                  <p className="mb-30">
                    By accessing and using the Sudeep ENT Hospital website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>2. Use of Website</h3>
                  <p className="mb-30">
                    You agree to use our website only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the website. Prohibited behavior includes harassing or causing distress or inconvenience to any person, transmitting obscene or offensive content, or disrupting the normal flow of dialogue within our website.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>3. Medical Disclaimer</h3>
                  <p className="mb-30">
                    The information provided on this website is for general informational purposes only and should not be considered as medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
                  </p>
                  <p className="mb-30">
                    In case of a medical emergency, please contact your local emergency services immediately or visit the nearest emergency room.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>4. Appointments and Services</h3>
                  <p className="mb-30">
                    When scheduling an appointment through our website:
                  </p>
                  <ul className="list-items list-unstyled mb-30">
                    <li>You agree to provide accurate and complete information</li>
                    <li>Appointments are subject to availability and confirmation</li>
                    <li>We reserve the right to cancel or reschedule appointments if necessary</li>
                    <li>You are responsible for arriving on time for your appointment</li>
                    <li>Cancellation policies apply as communicated during booking</li>
                  </ul>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>5. Intellectual Property</h3>
                  <p className="mb-30">
                    All content on this website, including text, graphics, logos, images, and software, is the property of Sudeep ENT Hospital or its content suppliers and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content on this website without our express written permission.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>6. User Accounts and Information</h3>
                  <p className="mb-30">
                    If you create an account or provide information on our website, you are responsible for:
                  </p>
                  <ul className="list-items list-unstyled mb-30">
                    <li>Maintaining the confidentiality of your account credentials</li>
                    <li>All activities that occur under your account</li>
                    <li>Providing accurate and current information</li>
                    <li>Notifying us immediately of any unauthorized use of your account</li>
                  </ul>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>7. Limitation of Liability</h3>
                  <p className="mb-30">
                    Sudeep ENT Hospital shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the website or services. Our total liability to you for all claims arising from or related to the use of our website shall not exceed the amount you paid to us, if any, for accessing the website.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>8. Indemnification</h3>
                  <p className="mb-30">
                    You agree to indemnify and hold harmless Sudeep ENT Hospital, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of or related to your use of the website, violation of these terms, or infringement of any rights of another party.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>9. Third-Party Links</h3>
                  <p className="mb-30">
                    Our website may contain links to third-party websites or services that are not owned or controlled by Sudeep ENT Hospital. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites. You acknowledge and agree that Sudeep ENT Hospital shall not be responsible or liable for any damage or loss caused by or in connection with the use of any third-party content, goods, or services.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>10. Modifications to Terms</h3>
                  <p className="mb-30">
                    We reserve the right to modify these Terms and Conditions at any time. We will notify users of any material changes by posting the updated terms on our website with a new "Last Updated" date. Your continued use of the website after such modifications constitutes your acceptance of the updated terms.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>11. Governing Law</h3>
                  <p className="mb-30">
                    These Terms and Conditions shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Gujarat, India.
                  </p>

                  <h3 className="blog__title mb-20" style={{ fontSize: '24px' }}>12. Contact Information</h3>
                  <p className="mb-30">
                    If you have any questions about these Terms and Conditions, please contact us:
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

