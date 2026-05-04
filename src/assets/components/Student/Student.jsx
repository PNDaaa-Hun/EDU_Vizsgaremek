import { useState } from "react";
import SideMenu from '../SideMenu/SideMenu';
import Table from '../Table/Table';
import './Student.css';
import { Outlet } from "react-router-dom";
import StudentGrades from "./StudentGrades/StudentGrades";
import Header from "../Header/Header";

function Student() {

  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
    <Outlet />
      <Header></Header>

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

        {/* CALENDAR */}
        <div className="main-content">
          <Table />
        </div>

      </div>
    </>
  );
}

export default Student;
