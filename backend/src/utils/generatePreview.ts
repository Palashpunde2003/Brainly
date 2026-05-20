import { detectURLType } from "./detectURLType.js"
import { getWebsitePreview } from "./getWebsitePreview.js";
import { getYoutubePreview } from "./getYoutubePreview.js";
import { getTweetPreview } from "./getTweetPreview.js";

export const generatePreview = async (url: string) => {
    try {
        const type = detectURLType(url);

        switch(type) {
            case "youtube":
                return getYoutubePreview(url);
            
            case "tweet":
                return getTweetPreview(url);
            
            default:
                return await getWebsitePreview(url);
        }
    } catch (error) {
        console.error(`Error generating preview for ${url}:`, error);
        return {
            type: "website",
            url,
            title: "Preview unavailable",
            description: "Unable to fetch preview for this URL",
            error: true,
        };
    }
};