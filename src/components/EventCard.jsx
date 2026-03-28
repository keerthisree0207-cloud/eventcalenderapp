export default function EventCard({ event, onDelete }) {
  return (
    <div className="card">
      <h3>{event.name}</h3>
      <p>{event.date} {event.time}</p>
      <p>{event.venue}</p>
      <button onClick={() => onDelete(event.id)}>Delete</button>
    </div>
  );
}