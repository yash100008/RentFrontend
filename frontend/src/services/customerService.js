
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/customers`;
console.log("Customer Service API URL:", API_URL);

// Get all customers
export const getAllCustomers = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Find or create customer
export const findOrCreateCustomer = async (customerData) => {
    const response = await axios.post(
        `${API_URL}/find-or-create`,
        customerData
    );
    return response.data;
};

// Add customer
export const addCustomer = async (customer) => {
    const response = await axios.post(API_URL, customer);
    return response.data;
};

// Update customer
export const updateCustomer = async (id, customer) => {
    const response = await axios.put(`${API_URL}/${id}`, customer);
    return response.data;
};

// Delete customer
export const deleteCustomer = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
