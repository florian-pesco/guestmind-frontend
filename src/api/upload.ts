import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

export const uploadFile = async (formData: FormData): Promise<string> => {
    const response = await axios.post(`${BASE_URL}/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};
