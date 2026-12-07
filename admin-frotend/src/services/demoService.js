import api from './api';

export const fetchAllItems = async (params) => {
    const response = await api.get('/your-endpoint', { params });
    return response.data;
};

export const fetchItemById = async (id) => {
    const response = await api.get(`/your-endpoint/${id}`);
    return response.data;
};

export const createItem = async (data) => {
    const response = await api.post('/your-endpoint', data);
    return response.data;
};

export const updateItem = async (id, data) => {
    const response = await api.patch(`/your-endpoint/${id}`, data);
    return response.data;
};

export const deleteItem = async (id) => {
    const response = await api.delete(`/your-endpoint/${id}`);
    return response.data;
};

const demoService = {
    fetchAllItems,
    fetchItemById,
    createItem,
    updateItem,
    deleteItem
};

export default demoService;
