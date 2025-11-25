
import SideMenu from '../SideMenu/SideMenu';
import Table from '../Table/Table';
import './Student.css';
import StudentHeader from './StudentHeader/StudentHeader';

function Student() {
  return (
    <>
      <StudentHeader />

<div className="student-layout">
  <SideMenu />
  
  <div className="main-content">
    <Table />
    
  </div>
</div>

    </>
  );
}

export default Student;
