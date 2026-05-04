import './OpenClass.css';
import { useEffect, useState } from "react";
import api from "../api/api";

function OpenClass({ event, onClose }) {
  const [grades, setGrades] = useState([]);
  const [average, setAverage] = useState(null);

  const subjectId = event.extendedProps?.subjectId || event.extendedProps?.SubjectId;

  useEffect(() => {
    if (!subjectId) return;

    api.get(`/Grade/my-grades/${subjectId}`)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data?.$values || [];
        setGrades(data);
        if (data.length > 0) {
          const avg = data.reduce((sum, g) => sum + g.value, 0) / data.length;
          setAverage(avg.toFixed(2));
        }
      })
      .catch(err => console.error(err));
  }, [subjectId]);

  return (
    <div className="open-subject">
      <div className="subject">
        <h2>{event.title}</h2>
        <h3>Jegyek</h3>
        {grades.length === 0 ? <p>Nincs jegy</p> : (
          <ul>
            {grades.map(g => (
              <li key={g.id}>{g.value} - {new Date(g.createdAt).toLocaleDateString()}</li>
            ))}
          </ul>
        )}
        {average && <p className="average">Átlag: {average}</p>}
      </div>
      <button className='opclassclose' onClick={onClose}>Bezárás</button>
    </div>
  );
}

export default OpenClass;