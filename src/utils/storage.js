export const getEvents = () => JSON.parse(localStorage.getItem("events")) || [];

export const saveEvent = (event) => {
  const events = getEvents();
  events.push(event);
  localStorage.setItem("events", JSON.stringify(events));
};

export const deleteEvent = (id) => {
  const events = getEvents().filter(e => e.id !== id);
  localStorage.setItem("events", JSON.stringify(events));
};

export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
};