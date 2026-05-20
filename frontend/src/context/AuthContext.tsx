import {
    createContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";

import {
    signupApi,
    loginApi,
    userProfileApi,
    logoutApi,
} from "../api/auth";

import type {
    User,
    AuthContextType
} from "../types/auth";

export const AuthContext =
    createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [userToken, setUserToken] =
        useState<string | null>(null);

    const [userData, setUserData] =
        useState<User | null>(null);

    const [loading, setLoading] =
        useState<boolean>(true);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const token =
                    localStorage.getItem("token");

                if (!token) {
                    setLoading(false);
                    return;
                }

                setUserToken(token);
                const profile = await userProfileApi();
                setUserData(profile.user);

            } catch (error) {

                console.log("Invalid or expired token", error);
                localStorage.removeItem("token");

                setUserToken(null);
                setUserData(null);

            } finally {
                setLoading(false);
            }
        };
        loadUser();
    }, []);

    const login = async ( username: string, password: string) => {
        
        const response = await loginApi(username, password);

        localStorage.setItem("token", response.token);
        setUserToken(response.token);

        const profile = await userProfileApi();
        
        setUserData(profile.user);
    };

    const signup = async (username: string, password: string) => {

        const response = await signupApi(username, password);

        localStorage.setItem("token", response.token);
        setUserToken(response.token);

        const profile = await userProfileApi();
        setUserData(profile.user);
    };

    const logout = async () => {

        await logoutApi();
        localStorage.removeItem("token");

        setUserToken(null);
        setUserData(null);
    };

    return (
        <AuthContext.Provider
            value={{
                userToken,
                userData,
                loading,
                login,
                signup,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};