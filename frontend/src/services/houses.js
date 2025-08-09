import { apiClient } from "./httpClient";

export const fetchHouses = async () => {
    const response = await apiClient.get("/houses");
    return response.data;
};

export const fetchHouseById = async (id) => {
    const response = await apiClient.get(`/house/${id}`);
    return response.data;
};

export const postHouse = async (house) => {
    const response = await apiClient.post("/house", house);
    return response.data;
};

export const putHouse = async (id, house) => {
    const response = await apiClient.put(`/house/${id}`, house);
    return response.data;
};

export const deleteHouse = async (id) => {
    await apiClient.delete(`/house/${id}`);
};
