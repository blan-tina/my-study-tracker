import { useState } from 'react';
import SubjectForm from './SubjectForm';
import SubjectCard from './SubjectCard';

function Home() {
  const [subjects, setSubjects] = useState([]);

  function addSubject(name, hours) {
    const newSubject = {
      id: Date.now(),
      name: name,
      hours: hours,
      done: false
    };
    setSubjects([...subjects, newSubject]);
  }

  function toggleDone(id) {
    setSubjects(subjects.map(s => 
      s.id === id ? {...s, done: !s.done} : s
    ));
  }

  function deleteSubject(id) {
    setSubjects(subjects.filter(s => s.id !== id));
  }

  return (
    <div style={{padding: '20px', fontFamily: 'Arial'}}>
      <h1>Student Study Tracker</h1>
      
      <SubjectForm onAdd={addSubject} />
      
      {subjects.length === 0 ? (
        <p>No subjects yet — add one above!</p>
      ) : (
        subjects.map(subject => (
          <SubjectCard 
            key={subject.id}
            subject={subject}
            onToggle={() => toggleDone(subject.id)}
            onDelete={() => deleteSubject(subject.id)}
          />
        ))
      )}
    </div>
  );
}

export default Home;