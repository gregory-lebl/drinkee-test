import type { Event } from './types/Event'

interface EventsListProps {
    events: Event[]
    loading: boolean
}

const EventsList = ({ events, loading }: EventsListProps) => {
    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <table style={{ borderCollapse: 'collapse', width: '100%', margin: '20px 0' }}>
            <thead>
                <tr>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold' }}>ID</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold' }}>Name</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold' }}>Date</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold' }}>Venue</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold' }}>Liters</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold' }}>Revenue (EUR)</th>
                </tr>
            </thead>
            <tbody>
                {events.map((event) => (
                    <tr key={event.id}>
                        <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{event.id}</td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{event.name}</td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{event.date}</td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{event.venue}</td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{event.liters}</td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{event.revenue_eur}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default EventsList