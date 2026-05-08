import API from "./api";

export const signupApi = async (username: string, password: string) => {

    const response = await API.post("/user/signup", {
        username,
        password,
    });

    return response.data;
};

export const loginApi = async (username: string, password: string) => {

    const response = await API.post("/user/login", {
        username,
        password,
    });

    return response.data;
};

export const userProfileApi = async () => {

    const response = await API.get("/user/profile");
    return response.data;
};

export const logoutApi = async () => {

    localStorage.removeItem("token");
    return true;
};