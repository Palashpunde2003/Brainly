import { useQuery } from "@tanstack/react-query";
import { searchContentApi } from "../api/content";

export const useSearchContent = (query: string) => {
    return useQuery({
        queryKey: ["search-content", query],
        queryFn: () => searchContentApi(query),
        enabled: query.length >= 2,
        staleTime: 1000 * 60 * 5,
    });
};