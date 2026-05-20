export const getYoutubePreview = (url: string) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
    const match = url.match(regex);
    const videoId = match?.[1];

    if (!videoId) {
        throw new Error("Invalid YouTube URL");
    }

    return {
        type: "youtube",
        url: url,
        videoId: videoId,
        title: "YouTube Video",
        description: "Watch on YouTube",
        thumbnail: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
    };
};
