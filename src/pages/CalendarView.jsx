import dayjs from "dayjs";
import { useState } from "react";
import { getEvents } from "../utils/storage";
import { getEventsByDate } from "../api/eventApi";

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(null);
  const [apiEvents, setApiEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  const localEvents = getEvents();

  const startOfMonth = currentDate.startOf("month");
  const daysInMonth = currentDate.daysInMonth();

  const days = Array.from({ length: daysInMonth }, (_, i) =>
    startOfMonth.add(i, "day")
  );

  /* MONTH NAVIGATION */
  const prevMonth = () => {
    setCurrentDate(currentDate.subtract(1, "month"));
  };

  const nextMonth = () => {
    setCurrentDate(currentDate.add(1, "month"));
  };

  /* DATE CLICK */
  const handleDateClick = async (date) => {
    setSelectedDate(date);
    setLoading(true);

    const data = await getEventsByDate(date.format("YYYY-MM-DD"));

    setApiEvents(data);
    setLoading(false);
  };

  return (
    <div>
      {/* HEADER WITH BUTTONS */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <button onClick={prevMonth} style={{ marginRight: "10px" }}>
          ⬅️
        </button>

        <h2 style={{ flex: 1, textAlign: "center", color: "#3E2723" }}>
          {currentDate.format("MMMM YYYY")}
        </h2>

        <button onClick={nextMonth} style={{ marginLeft: "10px" }}>
          ➡️
        </button>
      </div>

      {/* CALENDAR GRID */}
      <div className="calendar">
        {days.map((d) => (
          <div
            className="day"
            key={d}
            onClick={() => handleDateClick(d)}
            style={{ cursor: "pointer" }}
          >
            <strong>{d.date()}</strong>

            {/* LOCAL EVENTS */}
            {localEvents
              .filter((e) => e.date === d.format("YYYY-MM-DD"))
              .map((e) => (
                <div className="event" key={e.id}>
                  {e.name}
                </div>
              ))}
          </div>
        ))}
      </div>

      {/* API EVENTS */}
      {selectedDate && (
        <div style={{ marginTop: "20px" }}>
          <h3>
            Events on {selectedDate.format("DD MMM YYYY")}
          </h3>

          {loading ? (
            <p>Loading API events...</p>
          ) : apiEvents.length > 0 ? (
            apiEvents.map((e) => (
              <div className="card" key={e.id}>
                <h4>{e.name}</h4>
                <p>{e.time}</p>
                <p>{e.venue}</p>
              </div>
            ))
          ) : (
            <p>No API events found</p>
          )}
        </div>
      )}
    </div>
  );
}