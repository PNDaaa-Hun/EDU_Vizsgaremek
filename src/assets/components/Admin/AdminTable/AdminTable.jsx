import { useEffect, useState } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import huLocale from "@fullcalendar/core/locales/hu";
import './AdminTable.css';

const API_BASE_URL = "https://localhost:7225/api";

export default function AdminTable() {
  const [events, setEvents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  
  const [showFormModal, setShowFormModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedCalendarEvent, setSelectedCalendarEvent] = useState(null);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    schoolClassId: "",
    subjectId: "",
    teacherId: "",
    timeSlotId: ""
  });

  const api = axios.create({ baseURL: API_BASE_URL });
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  const SafeArray = (data) => (Array.isArray(data) ? data : data?.$values || []);

  const loadData = async () => {
  try {
    const [scheduleRes, subjectsRes, classesRes, timeslotsRes, teachersRes] = await Promise.all([
      api.get("/TimeTable/table"),
      api.get("/SchoolData/subjects"),
      api.get("/SchoolData/classes"),
      api.get("/SchoolData/timeslots"),
      api.get("/Admin/teachers")
    ]);

    const subData = SafeArray(subjectsRes.data);
    const clsData = SafeArray(classesRes.data);
    const tsData = SafeArray(timeslotsRes.data);
    const tchrData = SafeArray(teachersRes.data);

    setSubjects(subData);
    setClasses(clsData);
    setTimeSlots(tsData);
    setTeachers(tchrData);

    const subjectMap = Object.fromEntries(subData.map(s => [s.id, s.name]));
    const classMap = Object.fromEntries(clsData.map(c => [c.id, c.name]));
    const timeslotMap = Object.fromEntries(tsData.map(t => [t.id, t]));

    // Get Monday of current week
    const baseDate = new Date();
    const dayOfWeek = baseDate.getDay(); // 0 is Sunday, 1 is Monday
    const diff = baseDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(baseDate.setDate(diff));
    monday.setHours(0, 0, 0, 0);

    const mapped = SafeArray(scheduleRes.data).map(entry => {
      const ts = timeslotMap[entry.timeSlotId];
      if (!ts) return null;
      
      // Use numeric index from database
      const start = new Date(monday);
      start.setDate(monday.getDate() + (parseInt(ts.day) - 1));
      
      // Clean time strings (08:00:00.000000 -> 08:00)
      const startTimeStr = ts.startTime.split('.')[0].substring(0, 5);
      const endTimeStr = ts.endTime.split('.')[0].substring(0, 5);

      const [sh, sm] = startTimeStr.split(":");
      start.setHours(parseInt(sh), parseInt(sm), 0);
      
      const end = new Date(start);
      const [eh, em] = endTimeStr.split(":");
      end.setHours(parseInt(eh), parseInt(em), 0);

      return {
        id: entry.id,
        title: `${subjectMap[entry.subjectId] || "Tárgy"} - ${classMap[entry.schoolClassId] || "Osztály"}`,
        start,
        end,
        extendedProps: entry
      };
    }).filter(Boolean);

    setEvents(mapped);
  } catch (err) { 
    console.error("Data load failed", err); 
  }
};

  useEffect(() => { loadData(); }, []);

  const openEditForm = () => {
    const data = selectedCalendarEvent.extendedProps;
    setEditId(selectedCalendarEvent.id);
    setForm({
      schoolClassId: data.schoolClassId,
      subjectId: data.subjectId,
      teacherId: data.teacherId,
      timeSlotId: data.timeSlotId
    });
    setShowActionModal(false);
    setShowFormModal(true);
  };

  const deleteEntry = async () => {
    try {
      await api.delete(`/TimeTable/${selectedCalendarEvent.id}`);
      setShowActionModal(false);
      loadData();
    } catch (err) { alert("Törlési hiba!"); }
  };

const save = async () => {
  try {
    // 1. Prepare the payload carefully
    const payload = {
      // Ensure these are numbers
      schoolClassId: parseInt(form.schoolClassId),
      subjectId: parseInt(form.subjectId),
      timeSlotId: parseInt(form.timeSlotId),
      
      // CRITICAL: TeacherId is likely a STRING in your DB (e.g. "J7C7DN")
      // Do NOT parseInt this unless your DB specifically uses numbers for teachers.
      teacherId: form.teacherId.toString(), 
      
      // Match the fields in your backend logic
      isCancelled: false,
      isTeacherAbsence: false,
      isExam: false,
      replaceTeacherId: null
    };

    if (editId) {
      console.log("Updating ID:", editId, "with payload:", payload);
      await api.put(`/TimeTable/${editId}`, payload);
    } else {
      await api.post(`/TimeTable`, payload);
    }

    // 2. Close modals immediately for a snappy UI
    setShowFormModal(false);
    setEditId(null);

    // 3. FORCE REFRESH: 
    // We clear the events first, then fetch. This forces FullCalendar to re-draw.
    setEvents([]); 
    await loadData(); 

    console.log("Data refreshed successfully");
  } catch (err) {
    // Detailed error logging to see exactly why the server says 500
    const serverErrorMessage = err.response?.data || "Internal Server Error";
    console.error("Server Error Details:", serverErrorMessage);
    alert(`Mentési hiba: ${serverErrorMessage}`);
  }
};

const handleActionDelete = async () => {
  try {
    await api.delete(`/TimeTable/${selectedCalendarEvent.id}`);
    setShowActionModal(false);
    
    // Refresh data
    setTimeout(() => {
      loadData();
    }, 200);
  } catch (err) {
    alert("Törlési hiba!");
  }
};

  return (
    <div className="calendar-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
        <h2 style={{ color: '#244768', margin: 0 }}>Órarend Adminisztráció</h2>
        <button className="newclass" onClick={() => { 
          setEditId(null); 
          setForm({ schoolClassId: "", subjectId: "", teacherId: "", timeSlotId: "" });
          setShowFormModal(true); 
        }}>
          ➕ Új óra hozzáadása
        </button>
      </div>

      <FullCalendar
  key={events.length} // <--- Adding this forces the calendar to re-render when the count changes
  plugins={[timeGridPlugin, dayGridPlugin, interactionPlugin]}
  initialView="timeGridWeek"
  headerToolbar={{
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay' 
  }}
  locale={huLocale}
  height="700px"
  slotMinTime="07:00:00"
  slotMaxTime="24:00:00"
  events={events} // This MUST point to your 'events' state
  allDaySlot={false}
  eventClick={(info) => {
    setSelectedCalendarEvent(info.event);
    setShowActionModal(true);
  }}
/>

      {/* ACTION MODAL: Using your .modal-bg and .modal classes */}
      {showActionModal && (
        <div className="modal-bg">
          <div className="modal">
            <h3 style={{ textAlign: 'center' }}>Válasszon műveletet</h3>
            <p style={{ textAlign: 'center', fontWeight: 'bold' }}>{selectedCalendarEvent.title}</p>
            <div className="modal-buttons" style={{ flexDirection: 'column' }}>
              <button onClick={openEditForm}>✏️ Szerkesztés</button>
              <button className="delete-btn" onClick={deleteEntry}>🗑️ Törlés</button>
              <button style={{ backgroundColor: '#716e6e' }} onClick={() => setShowActionModal(false)}>Mégse</button>
            </div>
          </div>
        </div>
      )}

      {/* FORM MODAL: Based on your screenshot layout */}
      {showFormModal && (
        <div className="modal-bg">
          <div className="modal">
            <h2 style={{ textAlign: 'center', color: '#244768' }}>{editId ? "Szerkesztés" : "Új óra"}</h2>
            
            <select value={form.schoolClassId} onChange={(e) => setForm({ ...form, schoolClassId: e.target.value })}>
              <option value="">Osztály kiválasztása...</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>

            <select value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })}>
              <option value="">Tantárgy kiválasztása...</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>

            <select value={form.teacherId} onChange={(e) => setForm({ ...form, teacherId: e.target.value })}>
              <option value="">Tanár kiválasztása...</option>
              {teachers.map(t => <option key={t.id} value={t.id}>{t.lastName} {t.firstName}</option>)}
            </select>

            <select value={form.timeSlotId} onChange={(e) => setForm({ ...form, timeSlotId: e.target.value })}>
              <option value="">Idősáv kiválasztása...</option>
              {timeSlots.map(ts => <option key={ts.id} value={ts.id}>{ts.day}: {ts.startTime} - {ts.endTime}</option>)}
            </select>

            <div className="modal-buttons" style={{ justifyContent: 'flex-start' }}>
              <button className="savechange" onClick={save}>💾 Mentés</button>
              <button className="savechange" style={{ backgroundColor: '#e53935' }} onClick={() => setShowFormModal(false)}>
                ❌ Mégse
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}