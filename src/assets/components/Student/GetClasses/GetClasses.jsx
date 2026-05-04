import Header from '../../Header/Header';
import './GetClasses.css';

function GetClasses(){
    return <>
    <Header></Header>
    <div className="wrapper">
        <h1>Az oldal ennek szakasza fejlesztés alatt áll.</h1>
        <h2>TárgyFelvételi</h2>
            <div className='getallclasses'>
                <div className='class'>
                    <select name="years">
                        <option>Első fél év</option>
                        <option>Második fél év</option>
                        <option>Harmadik fél év</option>
                        <option>Negyedik fél év</option>
                        <option>Ötödik fél év</option>
                        <option>Hatodik fél év</option>
                        <option>Hetedik fél év</option>
                        <option>Nyolcadik fél év</option>
                        <option>Kilencedik fél év</option>
                        <option>Tizedik fél év</option>
                        <option>Tizenegyedik fél év</option>
                        <option>Tizenkettedik fél év</option>
                    </select>

                    <select name="majors">
                        <option>c</option>
                        <option>c</option>
                        <option>v</option>
                    </select>

                    <select>
                        <option>v</option>
                        <option>v</option>
                    </select>
                </div>
            </div>

            <button className='addclasses'>Felvétel</button>
        </div>
        </>
}

export default GetClasses;