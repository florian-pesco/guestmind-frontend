import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const sendMessage = async (message: string, tenantID: string): Promise<string> => {
    try {
        const response = await axios.post(`${BASE_URL}/api/chat`,
            { message , tenantID},
            {
                headers: {
                    'Content-Type': 'application/json',
                    // Add any other headers your API requires
                },
                withCredentials: true, // Include if using cookies/session
            }
        );
        return response.data.response;
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
};