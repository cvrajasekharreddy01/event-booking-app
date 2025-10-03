import { useState, useEffect } from 'react';
const STORAGE_KEY = 'event_booking_events_v1';

export default function useLocalEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setEvents(JSON.parse(raw));
    } catch (e) { console.error(e) }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch (e) { console.error(e) }
  }, [events]);

  const addEvent = (ev) => setEvents(prev => [...prev, ev]);
  const updateEvent = (id, updates) => setEvents(prev => prev.map(e => e.id === id ? {...e, ...updates} : e));
  const removeEvent = (id) => setEvents(prev => prev.filter(e => e.id !== id));

  return { events, addEvent, updateEvent, removeEvent, setEvents };
}
