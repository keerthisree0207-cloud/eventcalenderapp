import { useState } from "react";
import { saveEvent } from "../utils/storage";

export default function AddEvent() {
  const [event, setEvent] = useState({});
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="form">
      <input
        placeholder="Event Name"
        onChange={(e) => setEvent({ ...event, name: e.target.value })}
      />

      <input
        type="date"
        onChange={(e) => setEvent({ ...event, date: e.target.value })}
      />

      <input
        type="time"
        onChange={(e) => setEvent({ ...event, time: e.target.value })}
      />

      <input
        placeholder="Venue"
        onChange={(e) => setEvent({ ...event, venue: e.target.value })}
      />

      <textarea
        placeholder="Description"
        onChange={(e) => setEvent({ ...event, desc: e.target.value })}
      />

      <button
        onClick={() => {
          saveEvent({
            ...event,
            id: Date.now(),
            user: user?.email, // track user
          });
          alert("Event Added");
        }}
      >
        Add Event
      </button>
    </div>
  );
}