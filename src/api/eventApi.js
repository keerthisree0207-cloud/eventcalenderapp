import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

export const getEventsByDate = async (date) => {
  try {
    const res = await axios.get(BASE_URL);

    return res.data.slice(0, 5).map((item) => ({
      id: item.id,
      name: item.title,
      date: date,
      time: "10:00 AM",
      venue: "API Hall",
    }));
  } catch (error) {
    console.error("API ERROR:", error);
    return [];
  }
};