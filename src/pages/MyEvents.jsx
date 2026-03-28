import { getEvents, deleteEvent } from "../utils/storage";
import EventCard from "../components/EventCard";

export default function MyEvents() {
  const events = getEvents();

  return (
    <div>
      {events.map((e) => (
        <EventCard
          key={e.id}
          event={e}
          onDelete={(id) => {
            deleteEvent(id);
            window.location.reload();
          }}
        />
      ))}
    </div>
  );
}