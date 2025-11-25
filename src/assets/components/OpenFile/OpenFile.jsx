import { useState } from 'react';
import './OpenFile.css';

function OpenFile(){
    const [file, setFile] = useState();
    function getfile(event){
        setFile(URL.createObjectURL(event.target.files[0]))
    }

    <>
    <div>
        <input type="file" onChange={getfile} />
        <img src={file}/>
    </div>
    </>
}
export default OpenFile;