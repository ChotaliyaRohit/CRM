import axios from 'axios';
import { message } from 'antd/es';
import API_URL from '../apiUri';
import { extractAndShowErrors } from '../functions/commonFunction';

const API_BASE_URL = API_URL.base;



export const useCrudOperations = (endpoint: string) => {
    const fullUrl = `${API_BASE_URL}${endpoint}`;

    const getById = async (id: string) => {
        try {
            const response = await axios.get(`${fullUrl}/${id}`);
            return response?.data?.apiData;
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to fetch item.');
            throw error;
        }
    };

    const createItem = async (data: any) => {
        try {
            const response = await axios.post(fullUrl, data);
            message.success(response?.data?.apiMessage || 'Item created successfully.');
            return response.data;
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to create item.');
            throw error;
        }
    };

    const updateItem = async (id: string, data: any) => {
        try {
            const response = await axios.put(`${fullUrl}/${id}`, data);
            message.success(response?.data?.apiMessage || 'Item updated successfully.');
            return response.data;
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to update item.');
            throw error;
        }
    };

    const deleteItem = async (id: string) => {
        try {
            await axios.delete(`${fullUrl}/${id}`);
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to delete item.');
            throw error;
        }
    };

    return { getById, createItem, updateItem, deleteItem };
};
