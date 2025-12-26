'use client';

import Link from 'next/link';
import Image from 'next/image';
import Carousel from './Carousel';
import { carouselPresets } from './CarouselPresets';

interface Doctor {
  name: string;
  job: string;
  description: string;
  image: string;
  imageAlt: string;
  profileLink: string;
}

interface MeetOurDoctorsProps {
  title?: string;
  description?: string;
  doctors?: Doctor[];
  className?: string;
  autoplay?: boolean;
  arrows?: boolean;
}

const defaultDoctors: Doctor[] = [
  {
    name: 'Dr. Vidhi Gupta',
    job: 'ENT Specialist',
    description: 'Experienced ENT specialist dedicated to providing comprehensive ear, nose, and throat care for patients of all ages.',
    image: '/images/doctor/vidhigupta.jpg',
    imageAlt: 'Dr. Vidhi Gupta',
    profileLink: '/doctors-single-doctor1'
  },
  {
    name: 'Dr. Prayatna Kumar',
    job: 'ENT Specialist',
    description: 'Expert ENT surgeon with extensive experience in treating complex ear, nose, and throat conditions.',
    image: '/images/doctor/PrayatnaKumar.jpg',
    imageAlt: 'Dr. Prayatna Kumar',
    profileLink: '/doctors-single-doctor2'
  }
];

export default function MeetOurDoctors({
  title = 'Meet Our Doctors',
  description = 'Our administration and support staff all have exceptional people skills and trained to assist you with all medical enquiries.',
  doctors = defaultDoctors,
  className = 'pb-80',
  autoplay = false,
  arrows = true
}: MeetOurDoctorsProps) {
  return (
    <section className={`team-layout2 ${className}`}>
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-6 offset-lg-3">
            <div className="heading text-center mb-40">
              <h3 className="heading__title">{title}</h3>
              <p className="heading__desc">{description}</p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <Carousel {...carouselPresets.team} autoplay={autoplay} arrows={arrows}>
              {doctors.map((doctor, index) => (
                <div key={index} className="member">
                  <div className="member__img" style={{ position: 'relative', width: '100%', height: 'auto', aspectRatio: '4/5' }}>
                    <Image 
                      src={doctor.image} 
                      alt={doctor.imageAlt} 
                      fill 
                      quality={100} 
                      style={{ objectFit: 'cover' }} 
                    />
                  </div>
                  <div className="member__info">
                    <h5 className="member__name">
                      <Link href={doctor.profileLink}>{doctor.name}</Link>
                    </h5>
                    <p className="member__job">{doctor.job}</p>
                    <p className="member__desc">{doctor.description}</p>
                    <div className="mt-20 d-flex flex-wrap justify-content-between align-items-center">
                      <Link href={doctor.profileLink} className="btn btn__secondary btn__link btn__rounded">
                        <span>Read More</span>
                        <i className="icon-arrow-right"></i>
                      </Link>
                      <ul className="social-icons list-unstyled mb-0">
                        <li><a href="https://www.facebook.com/p/Sudeep-Hospital-100057388901502/" target="_blank" rel="noopener noreferrer" className="facebook"><i className="fab fa-facebook-f"></i></a></li>
                        <li><a href="https://www.instagram.com/sudeephospital/?hl=en" target="_blank" rel="noopener noreferrer" className="instagram"><i className="fab fa-instagram"></i></a></li>
                        <li><a href="tel:+919327057640" className="phone"><i className="fas fa-phone-alt"></i></a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}

