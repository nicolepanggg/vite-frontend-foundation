import apiClient from '@/routes/Client';

//Sample function to get account search by user ID
export const getAccountSearchByUserId = async (userId: string) => {
    try {
        const url = `accounts/search/${userId}`;
        const response = await apiClient.get(url);
        return response.data;
    } catch (error) {
        console.error("Account with specific STRN is not found", error);
        throw error;
    }
}
