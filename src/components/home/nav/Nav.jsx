import './nav.css';
import { Link } from "react-router-dom";
import { FaHome, FaAngleRight } from "react-icons/fa";
import { LuUsers } from "react-icons/lu";
import { CiCalendarDate } from "react-icons/ci";
import { FaUserDoctor, FaRegEnvelopeOpen } from "react-icons/fa6";
import { IoCubeOutline, IoLockClosedOutline } from "react-icons/io5";
import { AiTwotoneAppstore } from "react-icons/ai";
import { MdMiscellaneousServices } from "react-icons/md";

const Nav = () => {
    return (
        <div className='nav'>
            <h1>Rhythm Admin</h1>

            <div className="emergency">
                <img src="./src/assets/emergency.png" alt="" />
                <h3>Emergency help</h3>
            </div>

            <div className="dash_div">
                <div className='dash_one'>
                    <FaHome />
                    <Link to="/" className='nav_link'>Dashboard</Link>
                </div>

                <FaAngleRight />
            </div>

            <ul className='links_ul'>
                <li>
                    <div className="link_li_div">
                        <CiCalendarDate />
                        <Link to="/Appoint" className='nav_link'>Appoints</Link>
                    </div>

                    <FaAngleRight />
                </li>

                <li>
                    <div className="link_li_div">
                        <LuUsers />
                        <span>Patients</span>
                    </div>

                    <FaAngleRight />
                </li>

                <li>
                    <div className="link_li_div">
                        <FaUserDoctor />
                        <span>Doctors</span>
                    </div>

                    <FaAngleRight />
                </li>

                <li>
                    <div className="link_li_div">
                        <IoCubeOutline />
                        <span>Features</span>
                    </div>

                    <FaAngleRight />
                </li>


                <li>
                    <div className="link_li_div">
                        <FaRegEnvelopeOpen />
                        <span>Charts</span>
                    </div>

                    <FaAngleRight />
                </li>


                <li>
                    <div className="link_li_div">
                        <AiTwotoneAppstore />
                        <span>Widgets</span>
                    </div>

                    <FaAngleRight />
                </li>


                <li>
                    <div className="link_li_div">
                        <IoLockClosedOutline />
                        <span>Auth</span>
                    </div>

                    <FaAngleRight />
                </li>


                <li>
                    <div className="link_li_div">
                        <MdMiscellaneousServices />
                        <span>Extras</span>
                    </div>

                    <FaAngleRight />
                </li>

            </ul>

            <div>
                <img src="" className='nav_img' alt="" />
            </div>

            <div className='footer_section'>
                <span>Rhythm Admin Dashboard</span>
                <p>@2022 All Rights Reserved</p>
            </div>
        </div>
    );
};

export default Nav;