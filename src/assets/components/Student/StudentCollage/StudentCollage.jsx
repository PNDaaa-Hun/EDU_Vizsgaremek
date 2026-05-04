import Header from '../../Header/Header';
import './StudentCollage.css'

function StudentCollage(){
    return <>
    <Header></Header>
    <div className="collage-container">
        <h1>Az oldal ennek szakasza fejlesztés alatt áll.</h1>
        <div className="container-input">
            <div className='con-text'><h4>Név:</h4><input type="text" /></div>
            <div className='con-text'><h4>Iskola:</h4><input type="text" /></div>
             <div className='con-text'><h4>Email</h4><input type="text" /></div>
             <div className='con-text'><h4>Telefonszám</h4><input type="text" /></div>
             <div className='con-text'><input type="text" /></div>
             <div className='con-text'><input type="text" /></div>
            <button>Igénylés</button>
        </div>
    </div>
    </>
}

export default StudentCollage;