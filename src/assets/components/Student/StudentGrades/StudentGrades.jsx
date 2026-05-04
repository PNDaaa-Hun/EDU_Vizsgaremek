import { useEffect, useState } from "react";
import "./StudentGrades.css";

function StudentGrades() {

  const [grades, setGrades] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {

    const token = localStorage.getItem("token");

    fetch("https://localhost:7225/grades", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
    .then(res => {
      if(!res.ok){
        throw new Error("Unauthorized");
      }
      return res.json();
    })
    .then(data => {
      if(Array.isArray(data)){
        setGrades(data);
      }
    })
    .catch(err => console.log(err));

  }, []);

  return (
    <div>

      <button onClick={() => setOpen(true)}>
        Jegyeim
      </button>

      {open && (
        <div className="modal">

          <div className="modal-content">

            <button 
              className="close"
              onClick={() => setOpen(false)}
            >
              X
            </button>

            <h2>Jegyeim</h2>

            <table>
              <thead>
                <tr>
                  <th>Tantárgy</th>
                  <th>Jegy</th>
                  <th>Dátum</th>
                </tr>
              </thead>

              <tbody>
                {grades.map(g => (
                  <tr key={g.id}>
                    <td>{g.subject}</td>
                    <td>{g.value}</td>
                    <td>
                      {new Date(g.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </div>
      )}

    </div>
  );
}

export default StudentGrades;