import { useRef } from "react";
import './OpenFile.css'

function OpenFile({ selectedFiles, setSelectedFiles }) {
  const inputRef = useRef();

  const handleChange = (e) => {
    const files = Array.from(e.target.files).map(file => ({
      file,
      url: URL.createObjectURL(file)
    }));

    setSelectedFiles(prev => [...prev, ...files]);
    e.target.value = "";
  };

  const removeFile = (index) => {
    URL.revokeObjectURL(selectedFiles[index].url);
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <input
        type="file"
        hidden
        multiple
        ref={inputRef}
        onChange={handleChange}
      />

      <button id="openfile-file" onClick={() => inputRef.current.click()}>
  📎
</button>


      {selectedFiles.map((f, i) => (
        <div key={i}>
          {f.file.name}
          <button onClick={() => removeFile(i)}>🗑️</button>
        </div>
      ))}
    </>
  );
}

export default OpenFile;
