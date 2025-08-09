import { apiClient } from "./httpClient";

export const fetchBatteries = async () => {
    const response = await apiClient.get("/batteries");
    return response.data;
};

export const fetchBatteryById = async (id) => {
    const response = await apiClient.get(`/battery/${id}`);
    return response.data;
};

export const postBattery = async (battery) => {
    const response = await apiClient.post("/battery", battery);
    return response.data;
};

export const putBattery = async (id, battery) => {
    const response = await apiClient.put(`/battery/${id}`, battery);
    return response.data;
};

export const deleteBattery = async (id) => {
    await apiClient.delete(`/battery/${id}`);
};
