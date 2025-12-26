import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import MeetOurDoctors from '../components/MeetOurDoctors';
import Link from 'next/link';

export default function Appointment() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Improve Quality Of Life Through Better Health."
      description="Medcity has been present in Europe since 1990, offering innovative solutions, specializing in medical services for treatment of medical infrastructure."
      image="/images/page-titles/5.jpg"
      layout="layout4"
      bgOverlay={true}
      textCenter={true}
      buttons={[
        { text: 'Find A Doctor', href: '/appointment', variant: 'secondary', outlined: true }
      ]}
    />

    {/* ======================
      Meet Our Doctors
    ========================= */}
    <MeetOurDoctors />

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
