import { useState } from "react";
import api from "../api/api";
import "./ForgotPassword.css"

export default function ForgotPassword(){

    const [email,setEmail] = useState("");
    const [message,setMessage] = useState("");

    const handleSubmit = async (e)=>{
        e.preventDefault();

        try{
            const res = await api.post("/auth/forgot-password",{
                email
            });

            setMessage(res.data);
        }
        catch{
            setMessage("Hiba történt.");
        }
    }

    return(
        <>
        <div className="containf">
        <div className="forgot-container">
        <h2>Jelszó visszaállítás</h2>
        <div className="forgotd">
        <form onSubmit={handleSubmit} className="auth-form">

            <input
                placeholder="Email"
                value={email}
                onChange={e=>setEmail(e.target.value)}
                required
            />

            <button className="sentfor">Küldés</button>

        </form>

        {message && <p>{message}</p>}
        </div>
        </div>
        </div>
        </>
    )
}