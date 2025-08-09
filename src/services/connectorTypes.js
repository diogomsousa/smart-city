import { apiClient } from "./httpClient";

export const fetchConnectorTypes = async () => {
    const response = await apiClient.get("/connector-types");
    return response.data;
};