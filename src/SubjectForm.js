import { useState } from 'react';

function SubjectForm({ onAdd }) {
  const [name, setName] = useState('');
  const [hours, setHours] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (name && hours) {
      onAdd(name, hours);
      setName('');
      setHours('');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{marginBottom: '20px'}}>
      <input 
        type="text" 
        placeholder="Subject name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{padding: '8px', marginRight: '10px'}}
      />
      <input 
        type="number" 
        placeholder="Hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        style={{padding: '12px', marginRight: '15px', width: '90px'}}
      />
      <button type="submit" style={{padding: '15px 25px'}}>
        Add Subject
      </button>
    </form>
  );
}

export default SubjectForm;