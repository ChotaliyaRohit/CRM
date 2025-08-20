import axios from 'axios';
import { message } from 'antd/es';
import API_URL from '../apiUri';
import { extractAndShowErrors } from '../functions/commonFunction';

const API_BASE_URL = API_URL.base;



export const useCrudOperations = (endpoint: string) => {
    const fullUrl = `${API_BASE_URL}${endpoint}`;
    const getData = async (url: string, params?: any) => {
        try {
            // const response = await axios.get(`${API_BASE_URL}${url}`);
            const response = await axios.get(`${API_BASE_URL}${url}`, { params });
            return response?.data?.apiData || [];
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to fetch data.');
            throw error;
        }
    };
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
            return response?.data;
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to create item.');
            throw error;
        }
    };

    const updateItem = async (id: string, data: any, idByQueryParam: boolean = false) => {
        try {
            const response = idByQueryParam ? await axios.put(`${fullUrl}?id=${id}`, data) : await axios.put(`${fullUrl}`, data);
            message.success(response?.data?.apiMessage || 'Item updated successfully.');
            return response?.data;
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to update item.');
            throw error;
        }
    };

    const deleteItem = async (id: string) => {
        try {
            let response = await axios.delete(`${fullUrl}/${id}`);
            return response?.data
        } catch (error: any) {
            extractAndShowErrors(error, 'Failed to delete item.');
            throw error;
        }
    };

    return { getData, getById, createItem, updateItem, deleteItem };
};
