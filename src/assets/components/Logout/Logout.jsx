import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import './Logout.css'

export default function Logout(){

    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        logout();
        navigate("/login");
    }

    return (
        <button className="logoutbutton" onClick={handleLogout}>
            Kijelentkezés
        </button>
    )
}