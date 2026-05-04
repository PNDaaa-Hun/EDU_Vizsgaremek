import { useState } from 'react';
import Register from '../Register/Register';
import AdminAddPerson from './AdminAddPerson/AdminAddPerson';
import AdminTable from './AdminTable/AdminTable';
import './Admin.css';
import AllUsers from './AllUsers/AllUsers';
import AdminExams from './AdminExams/AdminExams';
import Logout from '../Logout/Logout';
import AdminOnlineBooks from './AdminOnlineBooks/AdminOnlineBooks';



function Admin() {
  const [view, setView] = useState('users'); // users | timetable | books

  const tabs = [
    { id: 'users', label: 'Felhasználó létrehozása' },
    {id: 'allusers', label: 'Az összes felhasználó'},
    { id: 'timetable', label: 'Órarend' },
    //{id: 'exams' , label: 'Vizsgák'},
    { id: 'books', label: 'Online books' },
    { id: 'logout', label: 'Kijeletkezés' }
  ];

  return (
    <div className="admin-page">
    <div className="admin-container">
      {/* Tab gombok */}
      <div className="admin-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${view === tab.id ? 'active' : ''}`}
            onClick={() => setView(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tartalom */}
      <div className="admin-content">
        {view === 'users' && (
          <>
            <Register />
            <hr style={{ margin: "20px 0" }} />
            
          </>
        )}

        {view === 'allusers' && <AllUsers></AllUsers>}

        {view === 'timetable' && <AdminTable />}

        {/* {view === 'exams' && <AdminExams></AdminExams>}*/}

        {view === 'books' && <AdminOnlineBooks></AdminOnlineBooks>}

        {view === 'logout' && <Logout></Logout>}
      </div>
    </div>
    </div>
  );
}

export default Admin;