import { useState } from "react";
import api from "../api/api";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login: setAuth } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [twoFA, setTwoFA] = useState(false);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("Account/login", {
        email,
        password,
      });

      console.log(res);

      if (res.data.requiredTwoFactor) {
        await api.post("/Account/login/2fa/email", {
          email,
          password,
        });

        setTwoFA(true);
        setMessage("2FA kód elküldve emailben.");
        return;
      }

      const token = res.data.token;

      // 🔐 TOKEN MENTÉS
      localStorage.setItem("token", token);

      console.log("setAuth előtt lefut");
      setAuth({
        token,
        role: res.data.role,
      });
      console.log(res.data)
      navigate(`/${res.data.role}`);
    } catch(err) {
      console.error(err);
      setMessage("Hibás email vagy jelszó");
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/account/login/2fa/email/verify", {
        email,
        code,
      });

      const token = res.data.token;

      // 🔐 TOKEN MENTÉS
      localStorage.setItem("token", token);

      setAuth({
        token,
        role: res.data.role,
      });

      navigate(`/${res.data.role.toLowerCase()}`);
    } catch {
      setMessage("Érvénytelen 2FA kód");
    }
  };

  return (
    <div className="login-container">
      {" "}
      <h3>Admin / Oktató</h3>
      {!twoFA ? (
        <form className="auth-form" onSubmit={handleLogin}>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            placeholder="Jelszó"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>
      ) : (
        <form className="auth-form" onSubmit={handleVerify2FA}>
          <input
            placeholder="2FA kód"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <button type="submit">Verify 2FA</button>
        </form>
      )}
      {message && <p className="auth-message">{message}</p>}
      <p
        style={{ cursor: "pointer", color: "#4c78af", marginTop: "10px" }}
        onClick={() => navigate("/forgot-password")}
      >
        Elfelejtetted a jelszavad?
      </p>
    </div>
  );
}
