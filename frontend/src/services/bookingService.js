
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/bookings`;

// Create a new booking
export const createBooking = async (bookingData) => {
    const response = await axios.post(API_URL, bookingData);
    return response.data;
};

// Get all bookings
export const getAllBookings = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Get booking by ID
export const getBookingById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Get bookings by customer ID
export const getBookingsByCustomerId = async (customerId) => {
    const response = await axios.get(
        `${API_URL}/customer/${customerId}`
    );
    return response.data;
};

// Search bookings by customer name
export const searchBookingsByCustomerName = async (name) => {
    const response = await axios.get(`${API_URL}/search`, {
        params: { name }
    });
    return response.data;
};

// Update booking status
export const updateBookingStatus = async (id, status) => {
    const response = await axios.put(`${API_URL}/${id}/status`, null, {
        params: { status }
    });
    return response.data;
};

// Update payment
export const updatePayment = async (id, paymentStatus, paymentMethod) => {
    const response = await axios.put(`${API_URL}/${id}/payment`, null, {
        params: { paymentStatus, paymentMethod }
    });
    return response.data;
};

// Download invoice
export const downloadInvoice = async (bookingId) => {
    const response = await axios.get(
        `${API_URL}/${bookingId}/invoice`,
        { responseType: "blob" }
    );
    return response.data;
};

// Delete booking
export const deleteBooking = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
