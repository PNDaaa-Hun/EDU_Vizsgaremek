
import SideMenu from '../../SideMenu/SideMenu';
import TextAndFiles from '../../TextAndFiles/TextAndFiles';
import './StudentClasses.css';

function StudentClasses(){
    return <>
    <div className='chat-files'>
    <div className='side'>
    <SideMenu></SideMenu>
    </div>
    <div className='classes-files'>
    <TextAndFiles></TextAndFiles>
    
    </div>
    </div>
    </>
}

export default StudentClasses;