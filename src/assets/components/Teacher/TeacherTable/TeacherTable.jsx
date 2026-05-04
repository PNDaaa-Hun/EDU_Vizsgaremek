import './TeacherTable.css';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import { useEffect, useState } from 'react';
import huLocale from '@fullcalendar/core/locales/hu';
import TeacherStudents from '../TeacherStudents/TeacherStudents';
import api from '../../api/api';

function TeacherTable() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [teacherId, setTeacherId] = useState(null);

  // 1. Get TeacherId from Token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        // Checking common locations for the ID in Identity tokens
        const id = payload.TeacherId || payload.teacherId || 
                   payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
        setTeacherId(id);
      } catch (e) {
        console.error("Token parsing error:", e);
      }
    }
  }, []);

  const safeArray = (data) => (Array.isArray(data) ? data : data?.$values || []);

  const fetchEvents = async () => {
    if (!teacherId) return; // Wait until we have the ID

    try {
      // Use the teacherId in the query string as expected by your backend
      const [scheduleRes, subjectsRes, classesRes, timeslotsRes] =
        await Promise.all([
          api.get(`/TimeTable/teachertable?teacherId=${teacherId}`),
          api.get("/SchoolData/subjects"),
          api.get("/SchoolData/classes"),
          api.get("/SchoolData/timeslots")
        ]);

      const schedule = safeArray(scheduleRes.data);
      const subjects = safeArray(subjectsRes.data);
      const classes = safeArray(classesRes.data);
      const timeslots = safeArray(timeslotsRes.data);

      console.log("SCHEDULE FROM DB:", schedule);

      // Maps handling both PascalCase and camelCase
      const subjectMap = Object.fromEntries(subjects.map(s => [String(s.Id || s.id), s.Name || s.name]));
      const classMap = Object.fromEntries(classes.map(c => [String(c.Id || c.id), c.Name || c.name]));
      const timeslotMap = Object.fromEntries(timeslots.map(t => [String(t.Id || t.id), t]));

      const baseDate = new Date();
      const day = baseDate.getDay();
      const diff = baseDate.getDate() - day + (day === 0 ? -6 : 1);
      const monday = new Date(baseDate);
      monday.setDate(diff);

      const getDayIndex = (d) => {
        if (typeof d === "number") return d - 1;
        const map = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
        return map[d] ?? 0;
      };

      const mappedEvents = schedule
        .map(e => {
          const ts = timeslotMap[String(e.TimeSlotId || e.timeSlotId)];
          if (!ts) return null;

          const start = new Date(monday);
          start.setDate(monday.getDate() + getDayIndex(ts.Day || ts.day));

          const [h, m] = (ts.StartTime || ts.startTime || "08:00").split(":");
          start.setHours(+h, +m, 0);

          const end = new Date(start);
          if (ts.EndTime || ts.endTime) {
            const [eh, em] = (ts.EndTime || ts.endTime).split(":");
            end.setHours(+eh, +em, 0);
          } else {
            end.setHours(start.getHours() + 1);
          }

          return {
            id: e.Id || e.id,
            title: `${subjectMap[String(e.SubjectId || e.subjectId)] ?? "Ismeretlen"} - ${classMap[String(e.SchoolClassId || e.schoolClassId)] ?? "Osztály"}`,
            start,
            end,
            extendedProps: { ...e } // Pass all DB data to the modal
          };
        })
        .filter(Boolean);

      setEvents(mappedEvents);
    } catch (err) {
      console.error("Hiba:", err);
    }
  };

  // 2. Fetch events when teacherId is ready
  useEffect(() => {
    fetchEvents();
  }, [teacherId]);

  if (selectedEvent) {
    return (
      <TeacherStudents
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    );
  }

  return (
    <div className="calendar">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay"
        }}
        slotMinTime="08:00:00"
        slotMaxTime="23:00:00"
        events={events}
        allDaySlot={false}
        locales={[huLocale]}
        locale="hu"
        height="auto"
        eventClick={(info) => setSelectedEvent(info.event)}
      />
    </div>
  );
}

export default TeacherTable;