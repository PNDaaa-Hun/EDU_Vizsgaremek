import { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid";
import huLocale from "@fullcalendar/core/locales/hu";
import api from "../../api/api";

export default function StudentTable() {
  const [events, setEvents] = useState([]);

  const safeArray = (data) =>
    Array.isArray(data) ? data : data?.$values || [];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          scheduleRes,
          subjectsRes,
          classesRes,
          timeslotsRes,
          teachersRes, // 👈 ÚJ
        ] = await Promise.all([
          api.get("/TimeTable/studenttable"),
          api.get("/SchoolData/subjects"),
          api.get("/SchoolData/classes"),
          api.get("/SchoolData/timeslots"),
          api.get("/SchoolData/teachers"), // 👈 ÚJ (kell legyen backendben)
        ]);

        const schedule = safeArray(scheduleRes.data);
        const subjects = safeArray(subjectsRes.data);
        const classes = safeArray(classesRes.data);
        const timeslots = safeArray(timeslotsRes.data);
        const teachers = safeArray(teachersRes.data);

        console.log("schedule:", schedule);

        // 📌 MAP-ek
        const subjectMap = Object.fromEntries(
          subjects.map((s) => [String(s.id), s.name])
        );

        const classMap = Object.fromEntries(
          classes.map((c) => [String(c.id), c.name])
        );

        const teacherMap = Object.fromEntries(
          teachers.map((t) => [
            String(t.id),
            t.name || `${t.firstName} ${t.lastName}`,
          ])
        );

        const timeslotMap = Object.fromEntries(
          timeslots.map((t) => [String(t.id), t])
        );

        // 📅 hét kezdete
        const baseDate = new Date();
        const day = baseDate.getDay();
        const diff = baseDate.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(baseDate);
        monday.setDate(diff);

        const getDayIndex = (day) => {
          if (typeof day === "number") return day - 1;

          const map = {
            sunday: 0,
            monday: 1,
            tuesday: 2,
            wednesday: 3,
            thursday: 4,
            friday: 5,
            saturday: 6,
          };

          return map[String(day).toLowerCase().trim()];
        };

        // 📌 EVENTS
        const mappedEvents = schedule
          .map((e) => {
            const ts = timeslotMap[String(e.timeSlotId)];

            if (!ts) return null;

            const start = new Date(monday);
            start.setDate(monday.getDate() + getDayIndex(ts.day));

            const [h, m] = (ts.startTime || "08:00").split(":");
            start.setHours(+h, +m, 0);

            const end = new Date(start);

            if (ts.endTime) {
              const [eh, em] = ts.endTime.split(":");
              end.setHours(+eh, +em, 0);
            } else {
              end.setHours(start.getHours() + 1);
            }

            return {
              id: e.id,

              // 🔥 TANÁR + ÓRA + OSZTÁLY
              title: `${subjectMap[String(e.subjectId)] ?? "Ismeretlen"} - ${
                classMap[String(e.schoolClassId)] ?? "Osztály"
              } - ${teacherMap[String(e.teacherId)] ?? "Tanár"}`,

              start,
              end,
            };
          })
          .filter(Boolean);

        setEvents(mappedEvents);
      } catch (err) {
        console.error("Hiba:", err?.response?.data || err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="calendar">
      <FullCalendar
        plugins={[timeGridPlugin, dayGridPlugin]}
        initialView="timeGridWeek"
        locale={huLocale}
        height="auto"
        events={events}
        allDaySlot={false}
        slotMinTime="08:00:00"
        slotMaxTime="20:00:00"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "timeGridWeek,dayGridMonth",
        }}
      />
    </div>
  );
}