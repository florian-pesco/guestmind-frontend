import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api'; // adjust if hosted elsewhere

export const sendMessage = async (message: string): Promise<string> => {
    const response = await axios.post(`${BASE_URL}/chat`, { message });
    return response.data.response;
};
