import { useState } from "react";

function FileUploadBar({ onUpload }) {
  const [file, setFile] = useState(null);

  const BASE_URL = "https://localhost:7225";

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(
      `${BASE_URL}/api/Attachment/attachments/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await res.json();

    console.log("UPLOAD RESULT:", result);

    // 🔥 ID → URL konverzió itt
    const fileUrl =
      result.url ||
      `/api/Attachment/attachments/${result}`;

    onUpload(fileUrl);

    setFile(null);
  };

  return (
    <div className="file-upload-bar">
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload}>
        Feltöltés
      </button>
    </div>
  );
}

export default FileUploadBar;