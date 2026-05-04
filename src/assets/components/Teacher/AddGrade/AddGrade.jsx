import './AddGrade.css';

function AddGrades({ selectedGrade, onChange }) {
  return (
    <div className="grade-buttons">
      {[1, 2, 3, 4, 5].map(num => (
        <button
          key={num}
          className={`grade-btn ${selectedGrade === num ? "selected" : ""}`}
          onClick={() => onChange(num)}
        >
          {num}
        </button>
      ))}
    </div>
  );
}

export default AddGrades;