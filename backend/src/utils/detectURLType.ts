export const detectURLType = (url?: string) => {
    if(!url) {
        return "unknown";
    }
    if(url.includes("youtube.com") || url.includes("youtu.be")) {
        return "youtube";
    }

    if(url.includes("twitter.com") || url.includes("x.com")) {
        return "tweet";
    }

    if(url.endsWith(".pdf")) {
        return "pdf";
    }

    return "website";
}