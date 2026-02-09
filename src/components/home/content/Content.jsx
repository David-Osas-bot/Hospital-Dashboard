import './content.css'
import { RxHamburgerMenu } from "react-icons/rx";
import { CiSearch } from "react-icons/ci";
import { IoMdQrScanner, IoIosSettings } from "react-icons/io";
import { FaRegBell, FaProcedures } from "react-icons/fa";
import { FaWheelchairMove, FaArrowRotateRight } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";
import { BsCalendar2Check } from "react-icons/bs";
import { LuHeartPulse } from "react-icons/lu";
import { CgNotes } from "react-icons/cg";
import { MdSmokeFree } from "react-icons/md";
import { Line, Bar, Pie } from 'react-chartjs-2';
import { lineChartData, barChartData, pieChartData, pieChartDataTwo } from '../../../FAKE_DATA.JS';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

const Content = () => {
  return (
    <div className='content'>


      {/*=============================== HEADER SECTION ==================================== */}
      <div className="header_section">

        <div className="right_section">
          <nav>
            <RxHamburgerMenu />
          </nav>

          <div className="search_div">
            <input type="text" placeholder='Search' />
            <CiSearch className='icon' />
          </div>
        </div>

        <div className="left_section">
          <div>
            <IoMdQrScanner className='yellow_icon' />
          </div>

          <div>
            <FaRegBell className='green_icon' />
          </div>

          <div>
            <IoIosSettings className='red_icon' />
          </div>

          <section>
            <span>John Doe</span>
            <p>ADMIN</p>
          </section>

          <img src="./src/assets/admin.jpg" alt="" />
        </div>
      </div>
      {/*=============================== HEADER SECTION ENDS HERE ==================================== */}









      {/*=============================== TOTAL SECTION ==================================== */}

      <section className='total_section'>
        <main>
          <div>
            <FaWheelchairMove className="total_icon" />
            <span>4,569</span>
            <nav>Patient</nav>
          </div>
        </main>

        <main>
          <div>
            <IoDocumentText className="total_icon" />
            <span>23,009</span>
            <nav>Encounters</nav>
          </div>
        </main>

        <main>
          <div>
            <BsCalendar2Check className="total_icon" />
            <span>56</span>
            <nav>Appointments</nav>
          </div>
        </main>

        <main>
          <div>
            <LuHeartPulse className="total_icon" />
            <span>12,100</span>
            <nav className='lab_nav'>Lab</nav>
          </div>
        </main>

        <main>
          <div>
            <CgNotes className="total_icon" />
            <span>14,023</span>
            <nav>Prescription</nav>
          </div>
        </main>

        <main>
          <div>
            <FaArrowRotateRight className="total_icon" />
            <span>4,567</span>
            <nav>Referral</nav>
          </div>
        </main>
      </section>
      {/*=============================== TOTAL SECTION ENDS HERE==================================== */}








      {/*=============================== CHART SECTION ==================================== */}
      <section className="chart_section">
        <main>
          <Line
            data={lineChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </main>

        <main>
          <Bar
            data={barChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </main>

        <main>
          <Pie
            data={pieChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </main>
      </section>
      {/*=============================== CHART SECTION ENDS HERE==================================== */}









      {/*=============================== PATIENT SECTION ==================================== */}
      <section className="patient-section">
        <div className='patient-data'>
          <div className="patient-head">
            <div>
              <span>Current Vitals</span>
            </div>

            <div className='patient_search'>
              <input type="text" placeholder='Search patient' />
              <CiSearch className='patient_search_icon' />
            </div>
          </div>

          <div className='nameId_div'>
            <div>
              <span>Patient Name:</span>
              <b>Josalyn</b>
            </div>

            <div>
              <span>Patient Id:</span>
              <b>1254896</b>
            </div>
          </div>

          <div className="patient_attributes">
            <main>
              <div className='firstchild'>
                <img src="./src/assets/tool1.png" alt="" />
              </div>

              <div className='secondchild'>
                <span>Weight</span>
                <b>230</b>
              </div>
            </main>

            <main>
              <div className='first-section'>
                <img src="./src/assets/human.png" alt="" />
              </div>

              <div className='second-section'>
                <span>Height</span>
                <b>6'1</b>
              </div>
            </main>

            <main>
              <div className='group'>
                <div>
                  <span>BMI</span>
                </div>

                <div>
                  <b>30.34</b>
                </div>
              </div>
            </main>
          </div>

          <div className='blood-group'>
            <span>Blood Pressure</span>

            <div className='blood-details'>
              <div className='blood-details-one'>
                <div>
                  <span>150</span>
                </div>

                <div>
                  <p>Systalic</p>

                  <b>mmHg</b>
                </div>
              </div>

              <div className='blood-details-two'>
                <div>
                  <span>90</span>
                </div>

                <div>
                  <p>Diastolic</p>

                  <b>mmHg</b>
                </div>
              </div>
            </div>

            <small className='recorded'>Recorded on: 25/06/2018</small>

            <div className='smoke_status'>
              <MdSmokeFree className='smoke_icon' />
              <p className='smoke'>Smoking Status: current everyday smoker</p>
            </div>
          </div>
        </div>



        <div className='doctor_data'>
          <div className="doctor_head">
            <div>
              <span>Doctor of the Month</span>
            </div>
          </div>

          <div className="doctor_img">
            <img src="./src/assets/new-david.png" alt="" />
          </div>

          <span className='dr'>Dr. David Osas</span>
          <p className='doctor_post'>Cardiologists</p>

          <div className="doctor_results">
            <div className='result_one'>
              <FaProcedures className='doctor_icon' />

              <div>
                <span>10</span>
                <p>Operations</p>
              </div>
            </div>

            <div className='line'></div>

            <div className='result_two'>
              <FaProcedures className='doctor_icon' />

              <div>
                <span>47</span>
                <p>Patients</p>
              </div>
            </div>
          </div>
        </div>


        <div className='patient_chart'>
          <div className="doctor_head">
            <div>
              <span>Patients in the Hospital</span>
            </div>
          </div>

          <div className="patient_container">
            <Pie
              data={pieChartDataTwo}
              options={{
                responsive: true,
                maintainAspectRatio: false,
              }}
            />
          </div>
        </div>
      </section>
      {/*=============================== PATIENT SECTION ENDS HERE==================================== */}

    </div>
  );
};

export default Content;