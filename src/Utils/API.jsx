// frontend/src/Utils/API.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://firewolf-fitness-backend-3.onrender.com", // 👈 backend ka port
});

export default API;