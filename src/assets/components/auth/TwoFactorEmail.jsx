import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function TwoFactorEmail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const [code, setCode] = useState("");

  const verify = async () => {
    const res = await fetch(
      "https://localhost:7225/api/Account/login/2fa/email/verify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: state.email,
          code
        })
      }
    );

    const data = await res.json();

    login({
  token: data.token,
  role: data.role
});
    navigate("/student");
  };

  return (
    <div>
      <h2>Email Code</h2>

      <input onChange={(e) => setCode(e.target.value)} />
      <button onClick={verify}>Verify</button>
    </div>
  );
}