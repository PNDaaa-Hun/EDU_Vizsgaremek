import { useState } from "react";
import "./Register.css";
import "../Admin/AdminStyle.css";
import { register } from "../api/api";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    middleName: "",
    lastName: "",
    phone: "",
    schoolId: "",
    classId: ""
  });

  const [role, setRole] = useState("Teacher");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "schoolId" || name === "classId"
          ? value === "" ? "" : Number(value)
          : value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");
  setLoading(true);

  try {
    const dataToSend = { ...form };

    if (role !== "Student") {
      delete dataToSend.classId;
    }

    // ❗ üres mezők kiszűrése
    const cleanData = Object.fromEntries(
      Object.entries(dataToSend).filter(
        ([_, v]) => v !== "" && v !== null
      )
    );

    const res = await register(cleanData, role);

    setMessage(res.message || "Sikeres regisztráció");
  } catch (err) {
    console.log("FULL ERROR:", err); // debug

    // 🔥 EZ A FONTOS RÉSZ
    if (err.response?.data) {
      const data = err.response.data;

      // 1️⃣ Ha string jön vissza
      if (typeof data === "string") {
        setMessage(data);
      }

      // 2️⃣ Ha ModelState (errors object)
      else if (data.errors) {
        const messages = Object.values(data.errors)
          .flat()
          .join("\n");

        setMessage(messages);
      }

      // 3️⃣ Ha sima message field
      else if (data.message) {
        setMessage(data.message);
      }

      // 4️⃣ fallback
      else {
        setMessage(JSON.stringify(data, null, 2));
      }
    } else {
      setMessage("Hálózati hiba vagy szerver nem elérhető");
    }
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="form-container">
      <h2>Register</h2>

      <form className="person-form" onSubmit={handleSubmit}>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
        />

        <input
          name="middleName"
          placeholder="Middle Name"
          value={form.middleName}
          onChange={handleChange}
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          name="schoolId"
          type="number"
          placeholder="School ID"
          value={form.schoolId}
          onChange={handleChange}
          required
        />

        {/* ✅ CSAK STUDENTNÉL */}
        {role === "Student" && (
          <input
            name="classId"
            type="number"
            placeholder="Class ID"
            value={form.classId}
            onChange={handleChange}
            required
          />
        )}

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Admin">Admin</option>
          <option value="Teacher">Teacher</option>
          <option value="Student">Student</option>
        </select>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      {message && <pre className="message">{message}</pre>}
    </div>
  );
}