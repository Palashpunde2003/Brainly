export type PreviewType = "youtube" | "tweet" | "website" | "pdf";

export interface BasePreview {
    type: PreviewType;
    url: string;
    title: string;
    description: string;
}

export interface YoutubePreview extends BasePreview {
    type: "youtube";
    videoId: string;
    thumbnail: string;
    embedUrl: string;
}

export interface TweetPreview extends BasePreview {
    type: "tweet";
    username: string;
    tweetId: string;
    embedUrl: string;
}

export interface WebsitePreview extends BasePreview {
    type: "website";
    image: string | null;
    logo: string | null;
}

export type Preview = YoutubePreview | TweetPreview | WebsitePreview;
