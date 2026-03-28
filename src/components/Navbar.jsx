export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="navbar">
      <h2>Event Scheduler</h2>
      <span>{user?.email}</span>
    </div>
  );
}