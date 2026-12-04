/*
useQuery / Read data, cache query results
useMutation / Perform add, modify, and delete operations, and track their execution status.
useQueryClient / Get the current QueryClient to manage the query cache.
*/

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {getAccountSearchByUserId}from '@/routes/Model';
import { type AccountData } from '@/types/common';

export const useAccountSearchByUserId = (userId: string) => {
    return useQuery({
        queryKey: ["AccountByUserId"],
        queryFn: () => getAccountSearchByUserId(userId),
    });
}

/*export const useAccountByFormInput = () => {
    return useMutation({
        mutationFn: (accountData: AccountData) => createAccountByFormInput(accountData),
        onSuccess: (data) => {
            console.log('成功加入新帳號，API 回應:', data);
        },
        onError: (error) => {
            console.error('Error occurred while creating account:', error);
        }
    });
};

export const useBatchDeleteAccounts = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (strnArray: string[]) => batchDeleteAccountsByUserIds(strnArray),
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["Accounts"] }),
                queryClient.invalidateQueries({ queryKey: ["AccountList"] }),
            ]);
        },
        onError: (error) => {
            console.error('Error occurred while batch deleting accounts:', error);
        }
    });
};

*/


