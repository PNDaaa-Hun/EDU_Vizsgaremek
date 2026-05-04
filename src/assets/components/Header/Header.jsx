import './Header.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Header() {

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
        <Link className="navbar-brand" to="/student">
          <img className="Logo" src="/logo.png" alt="EDU Logo" />
        </Link>

        {/* MOBIL TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVBAR */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/student">
                Főoldal
              </Link>
            </li>

            {/* A Kommentben a jővöbeli megvalósítások láthatók amik végül nem kerültek bele a projektbe */}
            {/* NYOMTATVÁNYOK *
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Nyomtatványok
              </a>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/student/kerelmek">
                    Kérelmek
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/student/nyilatkozatok">
                    Nyilatkozatok
                  </Link>
                </li>
              </ul>
            </li> 

            
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Igénylések
              </a>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/student/vizsgafelvetel">
                    Vizsga felvétel
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/student/targyfelveteli">
                    Tárgyfelvételi
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/student/collegiumjelentkezes">
                    Kollégium
                  </Link>
                </li>
              </ul>
            </li> */}

            {/* ONLINE KÖNYVEK */}
            <li className="nav-item">
              <Link className="nav-link" to="/onlinebooks">
                Online könyvek
              </Link>
            </li>

            {/* LOGOUT */}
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

export default Header;