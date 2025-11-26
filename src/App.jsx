import './App.css'
import { Routes, Route } from 'react-router-dom'
import Register from './assets/components/Register/Register'
import Student from './assets/components/Student/Student'


function App() {
  return <>
  {/*<Admin></Admin>*/}
  
    <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/students" element={<Student />} />
      </Routes>
      </>
      
  
}

export default App
