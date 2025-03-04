import { apiClient } from "./httpClient";

export const fetchRequests = async () => {
    const response = await apiClient.get("/requests");
    return response.data;
};

export const postRequest = async (request) => {
    const response = await apiClient.post("/request", request);
    return response.data;
};

export const deleteRequest = async (id) => {
    await apiClient.delete(`/request/${id}`);
};
