import './SideMenu.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Link } from "react-router-dom";

function SideMenu() {
    return (
        <div className='conmen'>
            <h3>Csatornák</h3>

            <div className='lists'>
                <ul style={{ listStyleType: "none", paddingLeft: 0, margin: 0 }}>
                    <Link to="/students/informatika">Informatika</Link>
                    <li><a href="#">Matematika</a></li>
                    <li><a href="#">Fizika</a></li>
                </ul>
            </div>

            <button data-bs-toggle="collapse" data-bs-target="#d" id='cs'>
                Rejtett csatornák
            </button>
            <div id="d" className="collapse">
                Lorem ipsum dolor text....
            </div>
        </div>
    );
}

export default SideMenu;
