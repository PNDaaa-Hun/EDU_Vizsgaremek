import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function TwoFactorAuth() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [code, setCode] = useState("");

  const handleVerify = async () => {
    const res = await fetch(
      "https://localhost:7225/api/Account/login/2fa/auth",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: state.email,
          code
        })
      }
    );

    if (!res.ok) {
      alert("Hibás kód");
      return;
    }

    const data = await res.json();

    login({
  token: data.token,
  role: data.role
});
    navigate("/student");
  };

  return (
    <div>
      <h2>Authenticator kód</h2>

      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={handleVerify}>Belépés</button>
    </div>
  );
}  