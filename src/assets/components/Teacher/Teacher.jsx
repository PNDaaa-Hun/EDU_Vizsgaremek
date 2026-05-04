import { useState } from "react";
import './Teacher.css';
import SideMenu from '../SideMenu/SideMenu';
import TeacherTable from './TeacherTable/TeacherTable.jsx';
import TeacherHeader from './TeacherHeader/TeacherHeader.jsx'
import Header from "../Header/Header.jsx";

function Teacher(){

    const [showMenu, setShowMenu] = useState(false);

    return (
    <>
      <TeacherHeader></TeacherHeader>

        <div className="student-layout">

            {/* MOBIL GOMB */}
            <button 
              className="mobile-menu-btn"
              onClick={() => setShowMenu(!showMenu)}
            >
              ☰ Csatornák
            </button>

            {/* SIDEMENU */}
            <div className={`side-wrapper ${showMenu ? "open" : ""}`}>
              <SideMenu />
            </div>

          <div className="main-content">
            <TeacherTable />
            </div>

        </div>
    </>
    );
}

export default Teacher;