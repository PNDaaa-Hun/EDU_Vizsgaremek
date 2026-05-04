import { useState } from "react";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function StudentLogin() {
  const { login: setAuth } = useAuth();
  const navigate = useNavigate();

  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/Account/studentlogin", {
        id: studentId,
        password
      });

        const email = res.data.email;

      if (res.data.requiredTwoFactor) {
        setTwoFA(true);
        setMessage("2FA szükséges.");
        return;
      }

      const token = res.data.token;

      // 🔐 TOKEN MENTÉS
      localStorage.setItem("token", token);

      setAuth({
        token,
        role: res.data.role
      });

      navigate(`/${res.data.role.toLowerCase()}`);

    } catch {
      setMessage("Hibás azonosító vagy jelszó");
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post(
        "/Account/login/2fa/email/verify",
        {
          email: studentId,
          code
        }
      );



      const token = res.data.token;

      // 🔐 TOKEN MENTÉS
      localStorage.setItem("token", token);

      setAuth({
        token,
        role: res.data.role
      });

      navigate(`/${res.data.role.toLowerCase()}`);

    } catch {
      setMessage("Érvénytelen 2FA kód");
    }
  };

  return (
    <>
      <h3>Diák</h3>

      {!twoFA ? (
        <form className="auth-form" onSubmit={handleLogin}>
          <input
            placeholder="Tanulói azonosító"
            value={studentId}
            onChange={e => setStudentId(e.target.value)}
            required
          />
          <input
            placeholder="Jelszó"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      ) : (
        <form className="auth-form" onSubmit={handleVerify2FA}>
          <input
            placeholder="2FA kód"
            value={code}
            onChange={e => setCode(e.target.value)}
            required
          />
          <button type="submit">Verify 2FA</button>
        </form>
      )}

      {message && <p className="auth-message">{message}</p>}
    </>
  );
}