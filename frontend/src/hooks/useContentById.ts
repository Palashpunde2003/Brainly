import { useQuery } from "@tanstack/react-query"
import { getContentByIdApi } from "../api/content"

export const useContentById = (id: string) => {
    return useQuery({
        queryKey: ["content", id],
        queryFn: () => getContentByIdApi(id),
        enabled: !!id,
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchOnWindowFocus: false,
    })
}