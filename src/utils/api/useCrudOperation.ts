// src/hooks/useCrudOperations.ts
import axios from 'axios';
import { message } from 'antd/es';
import API_URL from '../apiUri';

const API_BASE_URL = API_URL.base

export const useCrudOperations = (module: string) => {

    const createItem = async (data: any) => {
        try {
            const response = await axios.post(`${API_BASE_URL}${module}`, data);
            message.success(`${module} created successfully!`);
            return response.data;
        } catch (error: any) {
            message.error(`Failed to create ${module}.`);
            console.error('Create error:', error);
            throw error;
        }
    };

    const updateItem = async (id: string, data: any) => {
        try {
            const response = await axios.put(`${API_BASE_URL}${module}/${id}`, data);
            message.success(`${module} updated successfully!`);
            return response.data;
        } catch (error: any) {
            message.error(`Failed to update ${module}.`);
            console.error('Update error:', error);
            throw error;
        }
    };

    const deleteItem = async (id: string) => {
        try {
            await axios.delete(`${API_BASE_URL}${module}/${id}`);
            message.success(`${module} deleted successfully!`);
        } catch (error: any) {
            message.error(`Failed to delete ${module}.`);
            console.error('Delete error:', error);
            throw error;
        }
    };

    return { createItem, updateItem, deleteItem };
};