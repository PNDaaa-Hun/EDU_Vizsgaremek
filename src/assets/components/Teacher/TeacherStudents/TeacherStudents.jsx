import { useEffect, useState } from "react";
import api from "../../api/api";
import AddGrades from "../AddGrade/AddGrade";
//import AttendanceButtons from "../Attendance/AttendanceButtons";
import "./TeacherStudents.css";

function TeacherStudents({ event, onClose }) {
  const [students, setStudents] = useState([]);
  const [changes, setChanges] = useState({});
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchStudents = async () => {
    try {
      const classId =
        event?.extendedProps?.schoolClassId ||
        event?.extendedProps?.SchoolClassId;

      const res = await api.get(`/Grade/students-by-class/${classId}`);

      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.$values || [];

      setStudents(data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Nem sikerült betölteni a diákokat ❌");
    }
  };

  useEffect(() => {
    if (event) fetchStudents();
  }, [event]);

  const saveAll = async () => {
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      console.log("SAVE:", changes);

      setMessage("Sikeres mentés!");

      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setError("Hiba történt mentés közben!");

      setTimeout(() => setError(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="alapgrade">
        <h2>Students</h2>

        {students.map((student) => (
          <div key={student.id} className="student-card">
            <h3>
              {student.lastName || student.LastName}{" "}
              {student.firstName || student.FirstName}
            </h3>

            <AddGrades
              selectedGrade={changes[student.id]?.grade}
              onChange={(val) =>
                setChanges((p) => ({
                  ...p,
                  [student.id]: { ...p[student.id], grade: val },
                }))
              }
            />
{/* Jövőbeli tervek kezdete:
            <AttendanceButtons
              attendance={changes[student.id]?.attendance}
              onChange={(val) =>
                setChanges((p) => ({
                  ...p,
                  [student.id]: { ...p[student.id], attendance: val },
                }))
              }
            />*/}
          </div>
        ))}

        {message && <div className="success-msg">{message}</div>}
        {error && <div className="error-msg">{error}</div>}

     
        <div className="modal-buttons">
          <button onClick={saveAll} disabled={saving}>
            {saving ? "Mentés..." : "Mentés"}
          </button>
          <button onClick={onClose}>Bezár</button>
        </div>
      </div>
    </div>
  );
}

export default TeacherStudents;