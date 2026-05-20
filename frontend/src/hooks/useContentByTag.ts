import { useQuery } from "@tanstack/react-query"
import { getContentByTagApi } from "../api/content"

export const useContentByTag = (query: string) => {
    return useQuery({
        queryKey: ["content-tag", query],
        queryFn: () => getContentByTagApi(query),
        enabled: !!query,
        staleTime: 1000 * 60 * 5,
    });
};