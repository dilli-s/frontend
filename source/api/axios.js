import axios from "axios";

const API = axios.create({
  baseURL: "https://backend-swn0.onrender.com/",
  withCredentials: true,
});

export default API;