import Header from '../Header/Header';
import './Exams.css';

function Exams() {

  const exam = {
    title: "Matematika vizsga",
    start: "2026-02-25T10:00:00",
    end: "2026-02-25T11:00:00"
  };

  const handleSignUp = () => {
    console.log("Vizsga felvéve:", exam);
    // ide jön majd backend POST
  };
 
  return (
    <>
    <Header></Header>
    <h1>Az oldal ennek szakasza fejlesztés alatt áll.</h1>
      <h2>Felvehető vizsgák</h2>

      <div className='examget-all'>
        <div className='examssign'>
          <h5>{exam.title}</h5>
          <h6>Kezdés: {new Date(exam.start).toLocaleString()}</h6>
          <h6>Befejezés: {new Date(exam.end).toLocaleString()}</h6>

          <button className='addexams' onClick={handleSignUp}>
            Felveszem
          </button>
        </div>
        <div className='examssign'>
          <h5>{exam.title}</h5>
          <h6>Kezdés: {new Date(exam.start).toLocaleString()}</h6>
          <h6>Befejezés: {new Date(exam.end).toLocaleString()}</h6>

          <button className='addexams' onClick={handleSignUp}>
            Felveszem
          </button>
        </div>
      </div>
    </>
  );
}

export default Exams;