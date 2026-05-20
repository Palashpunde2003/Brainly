import API from "./api";
import type { Content, Tag } from "../types/content";

export const getContentApi = async () => {

    const response = await API.get("/content");
    return response.data;
};

export const getContentByIdApi = async (id: string) => {

    const response = await API.get(`/content/${id}`);
    return response.data;
};

export const getContentByTypeApi = async (type: string) => {

    const response = await API.get(`/content/type/${type}`);
    return response.data;
};

export const uploadContentApi = async (formData: FormData) => {

    const response = await API.post(
        "/content/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const deleteContentApi = async (id: string) => {

    const response = await API.delete(`/content/${id}`);
    return response.data;
};

export const searchContentApi = async (query: string): Promise<Content[]> => {
    const response = await API.get(`content/search?q=${query}`);

    return response.data;
}

export const getContentByTagApi = async(query: string) => {
    const response = await API.get(`content/tags?q=${query}`);
    
    return response.data;
}

export const getPreviewApi = async (url: string) => {
    const response = await API.get(`/preview?url=${encodeURIComponent(url)}`);
    
    return response.data;
} 