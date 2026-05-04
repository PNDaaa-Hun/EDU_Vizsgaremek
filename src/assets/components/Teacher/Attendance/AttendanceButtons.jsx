import './AttendanceButtons.css'

function AttendanceButtons({ attendance, onChange }) {
  return (
    <div className="attendance-buttons">

      <button
        className={attendance?.status === "present" ? "selected-present" : ""}
        onClick={() => onChange({ status: "present" })}
      >
        Jelen
      </button>

      <button
        className={attendance?.status === "absent" ? "selected-absent" : ""}
        onClick={() => onChange({ status: "absent" })}
      >
        Hiányzó
      </button>

      <input
        type="number"
        placeholder="Késés (perc)"
        value={attendance?.status === "late" ? attendance.minutes || "" : ""}
        className={attendance?.status === "late" ? "selected-late" : ""}
        onChange={(e) =>
          onChange({
            status: "late",
            minutes: parseInt(e.target.value)
          })
        }
      />
    </div>
  );
}

export default AttendanceButtons;