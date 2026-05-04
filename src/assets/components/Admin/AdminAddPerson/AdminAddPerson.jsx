import { useState } from "react";
import "./AdminAddPerson.css";
import '../AdminStyle.css'

export default function AdminAddPerson() {
  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    schoolId: 1
  });

  const [role, setRole] = useState("Student");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = role === "Student"
      ? "https://localhost:7225/api/admin/addStudent"
      : "https://localhost:7225/api/admin/addTeacher";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          SchoolId: Number(form.schoolId),
          ...(role === "Teacher" ? { AvailableTimeSlotIds: [] } : {})
        })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Hiba: ${res.status} - ${text}`);
      }

      const data = await res.json();
      setMessage(`${role} sikeresen hozzáadva! Id: ${data?.id || "N/A"}`);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Új személy hozzáadása</h2>
      <form className="person-form" onSubmit={handleSubmit}>
        <input name="firstName" placeholder="Keresztnév" value={form.firstName} onChange={handleChange} required />
        <input name="middleName" placeholder="Második név (opcionális)" value={form.middleName} onChange={handleChange} />
        <input name="lastName" placeholder="Vezetéknév" value={form.lastName} onChange={handleChange} required />
        <input name="schoolId" type="number" placeholder="Iskola ID" value={form.schoolId} onChange={handleChange} required />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Student">Diák</option>
          <option value="Teacher">Tanár</option>
        </select>
        <button type="submit" className="btn">Hozzáadás</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}