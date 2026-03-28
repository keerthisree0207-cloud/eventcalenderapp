import { getEvents, getUsers } from "../utils/storage";

export default function Admin() {
  const events = getEvents();
  const users = getUsers();

  return (
    <div>
      <h2>Registered Users</h2>

      <table>
        <thead>
          <tr>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i}>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: "20px" }}>All Events</h2>

      <table>
        <thead>
          <tr>
            <th>Event Name</th>
            <th>Date</th>
            <th>Time</th>
            <th>Venue</th>
            <th>User</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.date}</td>
              <td>{e.time}</td>
              <td>{e.venue}</td>
              <td>{e.user}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}