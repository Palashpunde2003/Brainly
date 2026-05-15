export type ContentType = "image" | "pdf" | "link" | "audio" | "text" | "video";

export type Tag = {
    _id: string;
    title: string;
}

export interface Content {
    _id: string;
    title: string;
    type: string;
    link?: string;
    filePath?: string;
    tags: Tag[];
}