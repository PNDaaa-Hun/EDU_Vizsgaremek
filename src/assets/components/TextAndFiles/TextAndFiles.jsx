import './TextAndFiles.css';

function TextAndFiles(){
    return <>
   <div className="uploadfilestext">
      <textarea 
        id="text" 
        placeholder="Írd ide a szöveget..."
        className="text-editor"
      ></textarea>
      <button>▷</button>
    </div>
    </>
}
export default TextAndFiles;