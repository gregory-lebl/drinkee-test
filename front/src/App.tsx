import { useState, useEffect } from 'react'
import EventsList from './EventsList';

interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
  liters: number;
  revenue_eur: number;
}

function App() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true)
      const endpoint = `${import.meta.env.VITE_API_URL}/events`
      const response = await fetch(endpoint)
      const data = await response.json()
      setEvents(data)
      setLoading(false)
    }

    fetchEvents()
  }, [])

  const sortByDate = () => {
    const sorted = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    setEvents(sorted)
  }

  const sortByVenue = () => {
    const sorted = [...events].sort((a, b) => a.venue.localeCompare(b.venue))
    setEvents(sorted)
  }

  return (
    <>
      <button onClick={sortByDate}>Trier par date</button>
      <button onClick={sortByVenue}>Trier par Lieu</button>
      <EventsList events={events} loading={loading} />
    </>
  )
}

export default App
