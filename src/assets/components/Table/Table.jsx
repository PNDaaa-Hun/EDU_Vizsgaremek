import "./Table.css";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useEffect, useState, useRef } from "react";
import huLocale from "@fullcalendar/core/locales/hu";
import OpenClass from "../OpenClass/OpenClass";
import api from "../api/api";

function Table() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [view, setView] = useState(
    window.innerWidth < 768 ? "timeGridDay" : "timeGridWeek"
  );
  const calendarRef = useRef(null);

  const [role, setRole] = useState(null);
  const [userId, setUserId] = useState(null);

  // 1. Get User Info from Token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const roleValue =
          payload.role ||
          payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/roles"];
        setRole(roleValue);

        // Map the correct ID based on role
        const id =
          roleValue === "Teacher"
            ? payload.TeacherId || payload.teacherId
            : payload.SchoolClassId || payload.schoolClassId;
        
        setUserId(id);
      } catch (e) {
        console.error("Token error:", e);
      }
    }
  }, []);

  const safeArray = (data) => (Array.isArray(data) ? data : data?.$values || []);

  const fetchEvents = async () => {
    // Only fetch if we have the necessary info
    if (!role || !userId) return;

    try {
      let url = "/TimeTable/table";
      if (role === "Teacher") {
        url = `/TimeTable/teachertable?teacherId=${userId}`;
      } else if (role === "Student") {
        url = `/TimeTable/studenttable?schoolClassId=${userId}`;
      }

      console.log(`DEBUG - Fetching schedule from: ${url}`);

      const [scheduleRes, subjectsRes, classesRes, timeslotsRes] =
        await Promise.all([
          api.get(url),
          api.get("/SchoolData/subjects"),
          api.get("/SchoolData/classes"),
          api.get("/SchoolData/timeslots"),
        ]);

      const schedule = safeArray(scheduleRes.data);
      const subjects = safeArray(subjectsRes.data);
      const classes = safeArray(classesRes.data);
      const timeslots = safeArray(timeslotsRes.data);

      const subjectMap = Object.fromEntries(
        subjects.map((s) => [String(s.Id || s.id), s.Name || s.name])
      );
      const classMap = Object.fromEntries(
        classes.map((c) => [String(c.Id || c.id), c.Name || c.name])
      );
      const timeslotMap = Object.fromEntries(
        timeslots.map((t) => [String(t.Id || t.id), t])
      );

      // Current week calculation
      const baseDate = new Date();
      const day = baseDate.getDay();
      const diff = baseDate.getDate() - day + (day === 0 ? -6 : 1);
      const monday = new Date(baseDate);
      monday.setDate(diff);

      const getDayIndex = (dayVal) => {
        if (typeof dayVal === "number") return dayVal - 1;
        const map = {
          sunday: 0, monday: 1, tuesday: 2, wednesday: 3,
          thursday: 4, friday: 5, saturday: 6,
        };
        return map[String(dayVal).toLowerCase().trim()];
      };

      const mappedEvents = schedule
        .map((e) => {
          const tsId = e.TimeSlotId || e.timeSlotId;
          const ts = timeslotMap[String(tsId)];

          if (!ts) {
            console.warn(`Event ${e.Id || e.id} hidden: Timeslot ${tsId} not found.`);
            return null;
          }

          const start = new Date(monday);
          const dayIndex = getDayIndex(ts.Day || ts.day);

          if (dayIndex === undefined) return null;

          start.setDate(monday.getDate() + dayIndex);

          const [h, m] = (ts.StartTime || ts.startTime || "08:00").split(":");
          start.setHours(+h, +m, 0);

          const end = new Date(start);
          const endTimeStr = ts.EndTime || ts.endTime;

          if (endTimeStr) {
            const [eh, em] = endTimeStr.split(":");
            end.setHours(+eh, +em, 0);
          } else {
            end.setHours(start.getHours() + 1);
          }

          const subjectName = subjectMap[String(e.SubjectId || e.subjectId)] ?? "Ismeretlen";
          const className = classMap[String(e.SchoolClassId || e.schoolClassId)] ?? "Osztály";

          return {
            id: e.Id || e.id,
            title: `${subjectName} - ${className}`,
            start,
            end,
            extendedProps: { ...e },
          };
        })
        .filter(Boolean);

      setEvents(mappedEvents);
    } catch (err) {
      console.error("Hiba:", err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [role, userId]);

  useEffect(() => {
    const handleResize = () => {
      const newView = window.innerWidth < 768 ? "timeGridDay" : "timeGridWeek";
      if (newView !== view) {
        setView(newView);
        calendarRef.current?.getApi().changeView(newView);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [view]);

  if (selectedEvent) {
    return (
      <OpenClass event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    );
  }

  return (
    <div className="calendar-wrapper">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin]}
        initialView={view}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        slotMinTime="08:00:00"
        slotMaxTime="22:00:00"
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

export default Table;