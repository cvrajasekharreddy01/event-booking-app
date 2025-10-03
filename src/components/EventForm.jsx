import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function EventForm({ initial, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [guests, setGuests] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || '');
      setStart(initial.start || '');
      setEnd(initial.end || '');
      setGuests(initial.guests || '');
      setNotes(initial.notes || '');
    }
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !start) return alert('Please provide title and start time');
    const payload = {
      id: initial?.id || uuidv4(),
      title, start, end: end || start, guests, notes
    };
    onSave(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Title
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Event title" />
      </label>
      <label>Start
        <input type="datetime-local" value={start} onChange={e=>setStart(e.target.value)} />
      </label>
      <label>End
        <input type="datetime-local" value={end} onChange={e=>setEnd(e.target.value)} />
      </label>
      <label>Guests
        <input value={guests} onChange={e=>setGuests(e.target.value)} placeholder="Comma separated" />
      </label>
      <label>Notes
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows="3" />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn">Save</button>
        <button type="button" onClick={onCancel} className="btn" style={{background:'#6b7280'}}>Cancel</button>
      </div>
    </form>
  )
}
