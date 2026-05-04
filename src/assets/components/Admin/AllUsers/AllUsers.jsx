import { useEffect, useState } from "react";
import api from "../../api/api";
import { getAddresses } from "../../api/userApi";
import "./AllUsers.css";

// --- SUB-COMPONENT: UserRow ---
const UserRow = ({ user, schools, addresses, setAddresses, setUsers, role, handleUpdate, handleDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Match address based on the user's addressId
  const addr = addresses.find((a) => String(a.id) === String(user.addressId)) || {
    street: "",
    city: "",
    state: "",
    zipCode: "",
    houseNumber: "",
  };

  const getSchoolName = (id) => schools.find((s) => s.id === id)?.name || "Nincs iskola";

  const handleAddressChange = (field, value) => {
    setAddresses((prev) => {
      const exists = prev.find((a) => String(a.id) === String(user.addressId));
      if (exists) {
        return prev.map((a) => (String(a.id) === String(user.addressId) ? { ...a, [field]: value } : a));
      }
      return [...prev, { ...addr, id: user.addressId, [field]: value }];
    });
  };

  const handleUserChange = (field, value) => {
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, [field]: value } : u)));
  };

  return (
    <div className="user-item-container">
      <li>
        <div className="inputs">
          <input
            value={user.firstName || ""}
            onChange={(e) => handleUserChange("firstName", e.target.value)}
            placeholder="Vezetéknév"
          />
          <input
            value={user.middleName || ""}
            onChange={(e) => handleUserChange("middleName", e.target.value)}
            placeholder="Középső név"
          />
          <input
            value={user.lastName || ""}
            onChange={(e) => handleUserChange("lastName", e.target.value)}
            placeholder="Keresztnév"
          />
          <span className="school-tag">{getSchoolName(user.schoolId)}</span>
        </div>

        <div className="buttons">
          <button className="detailsbutton" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Bezárás" : "Részletek"}
          </button>
          <button className="savebutton" onClick={() => handleUpdate(role, user, addr)}>
            Mentés
          </button>
          <button className="deletebutton" onClick={() => handleDelete(role, user.id)}>
            Törlés
          </button>
        </div>
      </li>

      {isExpanded && (
        <div className="details-box">
          <div className="details-grid">
            <section>
              <h4>Személyes adatok</h4>
              <label>Iskola:</label>
              <select
                value={user.schoolId || ""}
                onChange={(e) => handleUserChange("schoolId", Number(e.target.value))}
              >
                <option value="">Válasszon iskolát</option>
                {schools.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </section>

            <section>
              <h4>Cím adatok</h4>
              <label>Megye/Állam:</label>
              <input value={addr.state || ""} onChange={(e) => handleAddressChange("state", e.target.value)} />
              <label>Város:</label>
              <input value={addr.city || ""} onChange={(e) => handleAddressChange("city", e.target.value)} />
              <label>Utca:</label>
              <input value={addr.street || ""} onChange={(e) => handleAddressChange("street", e.target.value)} />
              <label>Házszám:</label>
              <input value={addr.houseNumber || ""} onChange={(e) => handleAddressChange("houseNumber", e.target.value)} />
              <label>Irányítószám:</label>
              <input value={addr.zipCode || ""} onChange={(e) => handleAddressChange("zipCode", e.target.value)} />
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function AllUsers() {
  const [admins, setAdmins] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [schools, setSchools] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [a, t, s, sch, addr] = await Promise.all([
        api.get("/Admin/admins"),
        api.get("/Admin/teachers"),
        api.get("/Admin/students"),
        api.get("/Admin/schools"),
        getAddresses(),
      ]);
      setAdmins(a.data || []);
      setTeachers(t.data || []);
      setStudents(s.data || []);
      setSchools(sch.data || []);
      setAddresses(addr.data || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async (role, id) => {
    if (!window.confirm("Biztosan törlöd?")) return;
    try {
      await api.delete(`/Admin/${role}s/${id}`);
      fetchAll();
    } catch (err) { alert("Hiba a törlésnél"); }
  };

  const handleUpdate = async (role, user, addr) => {
    try {
      // 1. Update User Profile
      await api.put(`/Admin/${role}s/${user.id}`, {
        firstName: user.firstName,
        lastName: user.lastName,
        middleName: user.middleName,
        schoolId: Number(user.schoolId),
        gradeId: user.gradeId,
        isAbsence: user.isAbsence,
        schoolClassId: user.schoolClassId
      });

      // 2. Handle Address Logic
      const addressData = {
        state: addr.state,
        city: addr.city,
        street: addr.street,
        zipCode: addr.zipCode,
        houseNumber: addr.houseNumber
      };

      if (user.addressId && user.addressId !== 0) {
        // If they have an address, update it
        await api.put(`/Admin/address/${user.addressId}`, addressData);
      } else {
        // If no addressId exists, create a new one
        // Note: Your backend POST should handle linking this to the user
        await api.post(`/Admin/address`, addressData);
      }

      alert("Sikeres mentés!");
      fetchAll();
    } catch (err) {
      console.error("Save Error:", err);
      alert("Mentési hiba.");
    }
  };

  if (loading) return <p>Betöltés...</p>;

  return (
    <div className="all-users-container">
      <h2>Felhasználók kezelése</h2>
      
      <Section title="Adminok" users={admins} setUsers={setAdmins} role="admin" 
        schools={schools} addresses={addresses} setAddresses={setAddresses} 
        handleUpdate={handleUpdate} handleDelete={handleDelete} />

      <Section title="Tanárok" users={teachers} setUsers={setTeachers} role="teacher" 
        schools={schools} addresses={addresses} setAddresses={setAddresses} 
        handleUpdate={handleUpdate} handleDelete={handleDelete} />

      <Section title="Diákok" users={students} setUsers={setStudents} role="student" 
        schools={schools} addresses={addresses} setAddresses={setAddresses} 
        handleUpdate={handleUpdate} handleDelete={handleDelete} />
    </div>
  );
}

const Section = ({ title, users, ...props }) => (
  <div className="user-section">
    <h3>{title}</h3>
    <ul>
      {users.map((u) => (
        <UserRow key={u.id} user={u} {...props} />
      ))}
    </ul>
  </div>
);