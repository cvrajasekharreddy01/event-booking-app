import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

export default function CalendarView({ events, onDateClick, onEventClick, onEventDrop }) {
  return (
    <FullCalendar
      plugins={[ dayGridPlugin, timeGridPlugin, interactionPlugin ]}
      initialView="dayGridMonth"
      headerToolbar={{
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      }}
      selectable={true}
      editable={true}
      events={events}
      dateClick={(arg) => onDateClick(arg)}
      eventClick={(info) => onEventClick(info.event)}
      eventDrop={(info) => onEventDrop(info.event)}
      height="auto"
    />
  )
}
