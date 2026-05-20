import got from 'got';
import { scraper } from '../services/preview.service.js';

export const getWebsitePreview = async (url: string) => {
    try {
        const { body: html } = await got(url, {
            timeout: { request: 10000 },
            retry: { limit: 2 },
        });
        
        const metadata = await scraper({
            html,
            url,
        });

        return {
            type: "website",
            url: url,
            title: metadata.title || "Website",
            description: metadata.description || "",
            image: metadata.image || null,
            logo: metadata.logo || null,
        };
    } catch (error) {
        console.error(`Error fetching website preview for ${url}:`, error);
        throw error;
    }
}