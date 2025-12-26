import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import MeetOurDoctors from '../components/MeetOurDoctors';
import Link from 'next/link';
import Image from 'next/image';

export default function Doctorsstandard() {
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
        Team
    ========================== */}
    <MeetOurDoctors className="pb-40" />

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
