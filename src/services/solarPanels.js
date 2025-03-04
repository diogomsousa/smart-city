import { apiClient, SOLAR_API_URL, API_KEY } from "./httpClient";

export const fetchSolarPanels = async () => {
    const response = await apiClient.get("/solarPanels");
    return response.data;
};

export const fetchSolarPanelById = async (id) => {
    const response = await apiClient.get(`/solarPanel/${id}`);
    return response.data;
};

export const fetchSolarPanelEnergyPred = async (lat, lon) => {
    const response = await apiClient.get(`${SOLAR_API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
    return response.data;
};

export const postSolarPanel = async (solarPanel) => {
    const response = await apiClient.post("/solarPanel", solarPanel);
    return response.data;
};

export const putSolarPanel = async (id, solarPanel) => {
    const response = await apiClient.put(`/solarPanel/${id}`, solarPanel);
    return response.data;
};

export const deleteSolarPanel = async (id) => {
    await apiClient.delete(`/solarPanel/${id}`);
};
