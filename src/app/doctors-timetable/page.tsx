import Header from '../components/Header';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import Link from 'next/link';
import Image from 'next/image';

export default function Doctorstimetable() {
  return (
    <>
      <Header />
      {/* /.Header */}

    <PageTitle
      title="Doctor's Timetable"
      image="/images/background/6.jpg"
      layout="layout5"
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: "Doctor's Timetable" }
      ]}
    />

    {/* ========================
       Doctors Timetable
    ========================== */}
    <section>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="table-responsive">
              <table className="doctors-timetable w-100">
                <thead>
                  <tr>
                    <th></th>
                    <th>Sunday</th>
                    <th>Monday</th>
                    <th>Tuesday</th>
                    <th>Wednesday</th>
                    <th>Thursday</th>
                    <th>Friday</th>
                    <th>Saturday</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      10.00
                    </td>
                    <td></td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>10.00</span><span>12.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>10.00</span><span>12.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>10.00</span><span>12.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>10.00</span><span>12.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>10.00</span><span>12.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>10.00</span><span>12.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      12.00
                    </td>
                    <td></td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>12.00</span><span>14.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>12.00</span><span>14.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>12.00</span><span>14.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>12.00</span><span>14.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>12.00</span><span>14.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>12.00</span><span>14.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      14.00
                    </td>
                    <td></td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>14.00</span><span>16.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>14.00</span><span>16.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>14.00</span><span>16.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>14.00</span><span>16.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>14.00</span><span>16.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Navsari / Bardoli</div>
                      <div className="event__time">
                        <span>14.00</span><span>16.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      18.00
                    </td>
                    <td></td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Surat</div>
                      <div className="event__time">
                        <span>18.00</span><span>21.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Surat</div>
                      <div className="event__time">
                        <span>18.00</span><span>21.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Surat</div>
                      <div className="event__time">
                        <span>18.00</span><span>21.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Surat</div>
                      <div className="event__time">
                        <span>18.00</span><span>21.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Surat</div>
                      <div className="event__time">
                        <span>18.00</span><span>21.00</span>
                      </div>
                      <div className="doctor__name">Dr. Prayatna Kumar</div>
                    </td>
                    <td className="event">
                      <a className="event__header" href="#">ENT Consultation</a>
                      <div className="event__type">Surat</div>
                      <div className="event__time">
                        <span>18.00</span><span>21.00</span>
                      </div>
                      <div className="doctor__name">Dr. Vidhi Gupta</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>{/* /.col-12 */}
        </div>{/* /.row */}
      </div>{/* /.container */}
    </section>{/* /.Doctors Timetable  */}

    {/* ========================
      Footer
    ========================== */}
      <Footer />
    </>
  );
}
