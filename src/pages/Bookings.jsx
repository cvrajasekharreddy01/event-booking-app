import { useState } from 'react'
import useLocalEvents from '../hooks/useLocalEvents'
import CalendarView from '../components/CalendarView'
import EventForm from '../components/EventForm'

export default function Bookings() {
  const { events, addEvent, updateEvent, removeEvent } = useLocalEvents()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const handleDateClick = (arg) => {
    // arg.dateStr contains date in YYYY-MM-DD
    const start = new Date(arg.dateStr).toISOString().slice(0,16)
    setEditing({ start })
    setModalOpen(true)
  }

  const handleEventClick = (event) => {
    setEditing({
      id: event.id,
      title: event.title,
      start: event.startStr,
      end: event.endStr,
      guests: event.extendedProps?.guests || '',
      notes: event.extendedProps?.notes || '',
    })
    setModalOpen(true)
  }

  const handleEventDrop = (event) => {
    updateEvent(event.id, { start: event.startStr, end: event.endStr })
  }

  const handleSave = (payload) => {
    if (editing?.id) updateEvent(payload.id, payload)
    else addEvent(payload)
    setModalOpen(false)
    setEditing(null)
  }

  const handleDelete = (id) => {
    if (!confirm('Delete this booking?')) return
    removeEvent(id)
    setModalOpen(false)
  }

  const fcEvents = events.map(e => ({
    id: e.id,
    title: e.title,
    start: e.start,
    end: e.end,
    extendedProps: { guests: e.guests, notes: e.notes }
  }))

  return (
    <div className="container">
      <div className="card">
        <h2>Bookings</h2>
        <p className="center">Click a date to create a booking, or click an event to edit.</p>
        <div className="grid-2" style={{marginTop:12}}>
          <div>
            <CalendarView events={fcEvents} onDateClick={handleDateClick} onEventClick={handleEventClick} onEventDrop={handleEventDrop} />
          </div>
          <div className="card" style={{height:'fit-content'}}>
            <h3>Your Upcoming Bookings</h3>
            {events.length === 0 && <p className="muted">No bookings yet</p>}
            <ul>
              {events.map(ev => (
                <li key={ev.id} style={{marginBottom:8}}>
                  <strong>{ev.title}</strong><br/>
                  <small>{ev.start.replace('T',' ')}</small>
                </li>
              ))}
            </ul>
            <div style={{marginTop:12}}>
              <button className="btn" onClick={()=>{ setEditing({start: new Date().toISOString().slice(0,16)}); setModalOpen(true)}}>Create Quick Booking</button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>{editing?.id ? 'Edit Booking' : 'New Booking'}</h3>
            <EventForm initial={editing} onSave={handleSave} onCancel={()=>{setModalOpen(false); setEditing(null)}} />
            {editing?.id && <div style={{marginTop:10}}><button className="btn" onClick={()=>handleDelete(editing.id)} style={{background:'#dc2626'}}>Delete Booking</button></div>}
          </div>
        </div>
      )}
    </div>
  )
}
