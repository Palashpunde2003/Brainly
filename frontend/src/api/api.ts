// connect to backend api  
import axios from "axios";

const API_URL = "http://localhost:3000/api/";

export const signupApi = async (username: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/user/signup`, { username, password });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const loginApi = async (username: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/user/login`, { username, password });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const userProfileApi = async (token: string) => {
    try {
        const response = await axios.get(`${API_URL}/user/profile`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getContentApi = async (token: string) => {
    try {
        const response = await axios.get(`${API_URL}/content`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const uploadContentApi = async (formData: FormData, token: string) => {
    try {
        const response = await axios.post(`${API_URL}/content/upload`,
            formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`,
            }
        })
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const deleteContentApi = async (id: string, token: string) => {
    try {
        const response = await axios.delete(`${API_URL}/content/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getContentByTypeApi = async (type: string, token: string) => {
    try {
        const response = await axios.get(`${API_URL}/content/type/${type}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getContentByIdApi = async (id: string, token: string) => {
    try {
        const response = await axios.get(`${API_URL}/content/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}