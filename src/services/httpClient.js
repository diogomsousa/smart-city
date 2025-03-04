import axios from "axios";

const API_URL = "http://localhost:8888";
const SOLAR_API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "082113b4e42e4bd89e11d6409ce5e93a";

const apiClient = axios.create({
    baseURL: API_URL,
    headers: { "Content-Type": "application/json" },
});

export { apiClient, SOLAR_API_URL, API_KEY };
