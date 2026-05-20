import { useQuery } from "@tanstack/react-query";
import { getPreviewApi } from "../api/content";
import type { Preview } from "../types/content";

export const usePreview = (url?: string) => {
    return useQuery<Preview, Error>({
        queryKey: ["preview", url],
        queryFn: () => getPreviewApi(url!),
        enabled: !!url && url.trim().length > 0,
        staleTime: 1000 * 60 * 60, // 1 hour
        gcTime: 1000 * 60 * 60 * 24, // 24 hours
        retry: 1,
    });
};