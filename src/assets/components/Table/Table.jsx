import './Table.css';
import { useState } from 'react';
import Calendar from 'react-calendar';

function Table() {
  const [date, setDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  const onChange = (newDate) => {
    setDate(newDate);
  };

  const onClickDay = (value) => {
    setSelectedDay(value);
  };

  const hours = [
    "08:00", "09:00", "10:00", "11:00",
    "12:00", "13:00", "14:00", "15:00",
    "16:00", "17:00"
  ];

  return (
    <>
      <div className="container">
        <Calendar
          onChange={onChange}
          value={date}
          onClickDay={onClickDay}
          className="table"
        />

        {selectedDay && (
          <div className="day-schedule">
            <h2>
              Órarend erre a napra: {selectedDay.toLocaleDateString()}
            </h2>

            <div className="hours-container">
              {hours.map((hour) => (
                <div key={hour} className="hour-block">
                  <strong>{hour}</strong> – szabad / óra / esemény
                </div>
              ))}
            </div>

            <button className="back-btn" onClick={() => setSelectedDay(null)}>
              Vissza
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Table;
