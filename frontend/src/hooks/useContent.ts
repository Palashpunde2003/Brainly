import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getContentApi, uploadContentApi, deleteContentApi } from "../api/content";

export const useContent = () => {
    const queryClient = useQueryClient();

    const contentQuery = useQuery({
        queryKey: ['content'], 
        queryFn: getContentApi, 
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchOnWindowFocus: false,
    });

    const uploadMutation = useMutation({
        mutationFn: uploadContentApi, 
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['content'],
            });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteContentApi, 
        onSuccess : () => {
            queryClient.invalidateQueries({
                queryKey: ['content'],
            });
        },
    });

    return {
        contentQuery,
        uploadMutation,
        deleteMutation,
    }
}