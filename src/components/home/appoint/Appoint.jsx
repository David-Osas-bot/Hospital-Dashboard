import "./appoint.css"

import { RxHamburgerMenu } from "react-icons/rx";
import { CiSearch } from "react-icons/ci";
import { IoMdQrScanner, IoIosSettings } from "react-icons/io";
import { FaRegBell } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";
import { LuUsers } from "react-icons/lu";





const Appoint = () => {
    return (
        <div className='appoint'>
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







            {/*=============================== QUEUE SECTION ==================================== */}

            <section className="queue_section">
                <div className="queue1">
                    <FaAngleLeft className="icon" />

                    <h2>Queue</h2>

                    <span>#103</span>
                </div>

                <div className="queue2">
                    <LuUsers />

                    <span>5:13:34</span>

                    <img src="" alt="" />

                    <RxHamburgerMenu />
                </div>
            </section>
            {/*=============================== QUEUE SECTION ENDS HERE =========================== */}







            {/*=============================== MAIN SECTION ==================================== */}
            <section className="main_section">
                <section className="total_visits">
                    <div>
                        <aside className="aside1">
                            <img src="./src/assets/logo.png" alt="" />
                        </aside>

                        <aside className="aside2">
                            <span>Awaiting visits</span>
                            <b>4</b>
                        </aside>
                    </div>

                    <div>
                        <aside className="aside1">
                            <img src="./src/assets/logo.png" alt="" />
                        </aside>

                        <aside className="aside2">
                            <span>Canceled visits</span>
                            <b>1</b>
                        </aside>
                    </div>

                    <div>
                        <aside className="aside1">
                            <img src="./src/assets/logo.png" alt="" />
                        </aside>

                        <aside className="aside2">
                            <span>Ended visits</span>
                            <b>9</b>
                        </aside>
                    </div>
                </section>

                <section className="table_section">
                    <table>
                        <tr>
                            <th>Name</th>
                            <th>Visit time</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Condition</th>
                        </tr>

                        <tr>
                            <td>Angela Bishop</td>
                            <td>3:15pm</td>
                            <td>Female</td>
                            <td>61</td>
                            <td>Diabetes</td>
                            <td>
                                <div>
                                    <span>Details</span>
                                </div>
                            </td>
                        </tr>
                    </table>
                </section>
            </section>
            {/*=============================== MAIN SECTION ENDS HERE ========================= */}


        </div>
    );
};

export default Appoint;