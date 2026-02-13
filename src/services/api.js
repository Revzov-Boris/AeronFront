import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080'; // URL бэкенда

export const getAircrafts = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/map`);
        return response.data;
    } catch (error) {
        console.error('Error fetching aircrafts:', error);
        throw error;
    }
};