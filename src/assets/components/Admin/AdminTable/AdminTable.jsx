import { useState } from 'react';
import Calendar from 'react-calendar';
import './AdminTable.css';

function AdminTable() {
  const [events, setEvents] = useState({});
  const [date, setDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  const [editingHour, setEditingHour] = useState(null); 
  const [tempValue, setTempValue] = useState("");       

  const hours = [
    "08:00", "09:00", "10:00", "11:00",
    "12:00", "13:00", "14:00", "15:00",
    "16:00", "17:00"
  ];

  const startEditing = (hour) => {
    setEditingHour(hour);
    const existing = events[selectedDay.toDateString()]?.[hour] || "";
    setTempValue(existing);
  };

  const saveHour = (hour) => {
    setEvents((prev) => ({
      ...prev,
      [selectedDay.toDateString()]: {
        ...(prev[selectedDay.toDateString()] || {}),
        [hour]: tempValue,
      },
    }));
    setEditingHour(null);
  };

  return (
    <div className="container">

      <Calendar
        onChange={setDate}
        value={date}
        onClickDay={setSelectedDay}
        className="table"
      />

      {selectedDay && (
        <div className="day-schedule">
          <h2>Órarend: {selectedDay.toLocaleDateString()}</h2>

          <div className="hours-container">
            {hours.map((hour) => (
              <div key={hour} className="hour-block">

                {editingHour === hour ? (
                  <input
                    type="text"
                    autoFocus
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    onBlur={() => saveHour(hour)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveHour(hour);
                    }}
                    className="hour-input"
                  />
                ) : (
                  <div onClick={() => startEditing(hour)}>
                    <strong>{hour}</strong> –{" "}
                    {events[selectedDay.toDateString()]?.[hour] || "szabad"}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="back-btn" onClick={() => setSelectedDay(null)}>
            Vissza
          </button>
        </div>
      )}
    </div>
  );
}

export default AdminTable;
