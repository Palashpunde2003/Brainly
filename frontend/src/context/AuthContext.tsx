import { createContext, useState, useEffect } from 'react';

import {
    signupApi,
    loginApi,
    userProfileApi,
} from '../api/api';

interface User {
    _id: string;
    username: string;
    password: string;
}

interface AuthContextType {
    userToken: string | null;
    userData: User | null;
    login: (username: string, password: string) => Promise<void>;
    signup: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>({
    userToken: null,
    userData: null,
    login: async () => { },
    signup: async () => { },
    logout: async () => { },
})

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [userToken, setUserToken] = useState<string | null>(null);
    const [userData, setUserData] = useState<User | null>(null);

    useEffect(() => {
        const loadToken = async () => {
            const token = localStorage.getItem("token");

            if (token) {
                setUserToken(token);

                try {
                    const profile = await userProfileApi(token);
                    setUserData(profile);
                } catch (error) {
                    console.log("Token expired or invalid:", error);
                    localStorage.removeItem("token");
                    setUserToken(null);
                }
            }
        };
        loadToken();
    }, []);

    const login = async (username: string, password: string) => {
        const response = await loginApi(username, password);

        if (response.token) {
            localStorage.setItem("token", response.token);
            setUserToken(response.token);

            const profile = await userProfileApi(response.token);
            setUserData(profile);
        }
    }

    const signup = async (username: string, password: string) => {
        const response = await signupApi(username, password);

        if (response.token) {
            localStorage.setItem("token", response.token);
            setUserToken(response.token);

            const profile = await userProfileApi(response.token);
            setUserData(profile);
        }
    }

    const logout = async () => {
        localStorage.removeItem("token");
        setUserToken(null);
        setUserData(null);
    }

    return (
        <AuthContext.Provider
            value={{
                userToken,
                userData,
                login,
                signup,
                logout
            }}>
            {children}
        </AuthContext.Provider>
    );
};

