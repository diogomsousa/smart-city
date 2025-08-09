import { apiClient } from "./httpClient";

export const fetchChargingStations = async () => {
    const response = await apiClient.get("/stations");
    return response.data;
};

export const fetchChargingStationById = async (id) => {
    const response = await apiClient.get(`/charging_station/${id}`);
    return response.data;
};

export const postChargingStation = async (chargingStation) => {
    const response = await apiClient.post("/charging_station", chargingStation);
    return response.data;
};

export const putChargingStation = async (id, chargingStation) => {
    const response = await apiClient.put(`/charging_station/${id}`, chargingStation);
    return response.data;
};

export const deleteChargingStation = async (id) => {
    await apiClient.delete(`/charging_station/${id}`);
};
