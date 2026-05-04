import './TeacherHeader.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

function TeacherHeader() {

  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container-fluid">

        {/* LOGO */}
        <Link className="navbar-brand" to="/teacher">
          <img className="Logo" src="/logo.png" alt="EDU Logo" />
        </Link>

        {/* MOBIL GOMB */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link text-white" to="/teacher">
                Főoldal
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/onlinebooks">
                Online könyvek
              </Link>
            </li>

            <li className="nav-item">
              <span
                className="nav-link"
                style={{ cursor: "pointer" }}
                onClick={handleLogout}
              >
                Kijelentkezés
              </span>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default TeacherHeader;