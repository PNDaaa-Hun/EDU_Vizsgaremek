import './StudentHeader.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function StudentHeader(){
    return <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">

        <a className="navbar-brand" href="/">
          <img 
            className='Logo'
            src="/logo.png" 
            alt="EDU Logo"
          />
        </a>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" href="#">Főoldal</a>
            </li>
            <div className="btn-group">
              <button type="button" className="btn btn-dark dropdown-toggle" data-bs-toggle="dropdown">Nyomtatványok</button>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Kérelmek</a></li>
                  <li><a className="dropdown-item" href="#">Beleegyezőnyilatkozatok</a></li>
                </ul>
            </div>
            <div className="btn-group">
              <button type="button" className="btn btn-dark dropdown-toggle" data-bs-toggle="dropdown">Rólunk</button>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Elérhetőségek</a></li>
                  <li><a className="dropdown-item" href="#">Oktatók</a></li>
                  <li><a className="dropdown-item" href="#">Kollégium</a></li>
                </ul>
            </div>
            <div className="btn-group">
              <button type="button" className="btn btn-dark dropdown-toggle" data-bs-toggle="dropdown">Igénylések</button>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Vizsga felvétel</a></li>
                  <li><a className="dropdown-item" href="#">Óra felvétel</a></li>
                </ul>
            </div>
          </ul>
        </div>

      </div>
    </nav>
    </>
}

export default StudentHeader;