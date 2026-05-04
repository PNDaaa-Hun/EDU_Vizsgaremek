import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/api";

export default function ResetPassword(){

    const [params] = useSearchParams();
    const token = params.get("token");

    const [password,setPassword] = useState("");
    const [confirm,setConfirm] = useState("");
    const [message,setMessage] = useState("");

    const handleSubmit = async (e)=>{
        e.preventDefault();

        try{
            const res = await api.post("/auth/reset-password",{
                token,
                newPassword: password,
                newConfirmPassword: confirm
            });

            setMessage(res.data);
        }
        catch{
            setMessage("Hibás vagy lejárt token.");
        }
    }

    return(
        <>
        <h2>Új jelszó</h2>

        <form onSubmit={handleSubmit} className="auth-form">

            <input
                type="password"
                placeholder="Új jelszó"
                value={password}
                onChange={e=>setPassword(e.target.value)}
            />

            <input
                type="password"
                placeholder="Jelszó megerősítés"
                value={confirm}
                onChange={e=>setConfirm(e.target.value)}
            />

            <button>Jelszó módosítása</button>

        </form>

        {message && <p>{message}</p>}
        </>
    )
}