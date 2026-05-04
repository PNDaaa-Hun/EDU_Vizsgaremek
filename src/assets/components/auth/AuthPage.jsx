import { useState } from "react";
import Login from "../Login/Login";
import StudentLogin from "../Login/StudentLogin";
import "./AuthPage.css";

export default function AuthPage() {
  const [loginType, setLoginType] = useState("email");

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">EDU System</h1>

        <div className="login-switch">
          <button
            onClick={() => setLoginType("email")}
            className={loginType === "email" ? "active" : ""}
          >
            Admin / Oktató
          </button>

          <button
            onClick={() => setLoginType("student")}
            className={loginType === "student" ? "active" : ""}
          >
            Diák
          </button>
        </div>

        {loginType === "email" && <Login />}
        {loginType === "student" && <StudentLogin />}
      </div>
    </div>
  );
}