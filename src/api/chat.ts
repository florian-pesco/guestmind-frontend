import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL; // adjust if hosted elsewhere

export const sendMessage = async (message: string): Promise<string> => {
    const response = await axios.post(`${BASE_URL}/api/chat`, { message });
    return response.data.response;
};
