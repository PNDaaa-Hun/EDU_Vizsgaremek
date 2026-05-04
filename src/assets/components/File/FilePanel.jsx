function FilePanel({ messages }) {
  const BASE_URL = "https://localhost:7225";

  const files = messages.filter(m => m.fileUrl);

  return (
    <div className="file-panel">
      <h4>Fájlok</h4>

      {files.map((f, i) => (
        <div key={i}>
          <a
            href={`${BASE_URL}${f.fileUrl}`}
            target="_blank"
            rel="noreferrer"
          >
            📎 {f.fileUrl}
          </a>
        </div>
      ))}
    </div>
  );
}

export default FilePanel;