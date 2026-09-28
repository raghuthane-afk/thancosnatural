import apiClient from "../utils/api";

// Function to fetch a single user by ID
export const contactUs = async (data) => {
    return await apiClient.post(`/contact-us/`, data);
};

