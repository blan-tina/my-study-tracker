function SubjectCard({ subject, onToggle, onDelete }) {
  // Convert Date.now() timestamp to readable time
  const date = new Date(subject.id);
  const timeString = date.toLocaleTimeString();

  return (
    <div style={{
      border: '1px solid gray',
      padding: '25px',
      marginBottom: '15px',
      borderRadius: '20px',
      backgroundColor: subject.done ? '#9ff6b3' : 'white'
    }}>
      <h3 style={{
        textDecoration: subject.done ? 'line-through' : 'none',
        margin: '0 0 10px 0'
      }}>
        {subject.name}
      </h3>
      <p>Hours: {subject.hours}</p>
      <p>Added at: {timeString}</p>
      <p>Status: {subject.done ? 'Done' : 'Not done'}</p>
      
      <button 
        onClick={onToggle}
        style={{marginRight: '10px', padding: '5px 10px'}}
      >
        {subject.done ? 'Mark Undone' : 'Mark as Done'}
      </button>
      
      <button 
        onClick={onDelete}
        style={{padding: '5px 10px', backgroundColor: '#f00e0e', color: 'white', border: 'none'}}
      >
        Delete
      </button>
    </div>
  );
}

export default SubjectCard;