import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// Auth API
export const signupAPI = (data) => API.post("/auth/signup", data);
export const loginAPI = (data) => API.post("/auth/login", data);
export const getMeAPI = () => API.get("/auth/me");

// Events API
export const getEventsAPI = (params) => API.get("/events", { params });
export const getEventByIdAPI = (id) => API.get(`/events/${id}`);
export const createEventAPI = (data) => API.post("/events", data);
export const updateEventAPI = (id, data) => API.put(`/events/${id}`, data);
export const deleteEventAPI = (id) => API.delete(`/events/${id}`);
export const getEventStatsAPI = () => API.get("/events/stats");

// Registrations API
export const registerForEventAPI = (eventId) => API.post("/registrations", { eventId });
export const cancelRegistrationAPI = (id) => API.put(`/registrations/${id}/cancel`);
export const getMyRegistrationsAPI = () => API.get("/registrations/my");
export const checkRegistrationAPI = (eventId) => API.get(`/registrations/check/${eventId}`);
export const getAllRegistrationsAPI = () => API.get("/registrations");
export const getEventRegistrationsAPI = (eventId) => API.get(`/registrations/event/${eventId}`);
export const getDashboardStatsAPI = () => API.get("/registrations/stats");

export default API;
