import { apiClient } from "./httpClient";

export const fetchVehicles = async () => {
    const response = await apiClient.get("/vehicles");
    return response.data;
};

export const fetchVehicleById = async (id) => {
    const response = await apiClient.get(`/vehicle/${id}`);
    return response.data;
};

export const postVehicle = async (vehicle) => {
    const response = await apiClient.post("/vehicle", vehicle);
    return response.data;
};

export const putVehicle = async (id, vehicle) => {
    const response = await apiClient.put(`/vehicle/${id}`, vehicle);
    return response.data;
};

export const deleteVehicle = async (id) => {
    await apiClient.delete(`/vehicle/${id}`);
};
