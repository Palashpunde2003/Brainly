import { useQuery } from "@tanstack/react-query"
import { getContentByTypeApi } from "../api/content"

export const useContentByType = (type: string) => {
    return useQuery({
        queryKey: ["content", type],
        queryFn: () => getContentByTypeApi(type),
        enabled: !!type && type !== "all",
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchOnWindowFocus: false,
    });
};