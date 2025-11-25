import './Header.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Header() {
  return (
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
            <li className="nav-item">
              <a className="nav-link" href="#">Rólunk</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Kapcsolat</a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Header;
