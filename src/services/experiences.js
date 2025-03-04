import { apiClient } from "./httpClient";

export const fetchExperiences = async () => {
    const response = await apiClient.get("/experiences");
    return response.data;
};

export const postExperience = async (experience) => {
    const response = await apiClient.post("/experience", experience);
    return response.data;
};

export const deleteExperience = async (id) => {
    await apiClient.delete(`/experience/${id}`);
};
