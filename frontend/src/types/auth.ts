export interface User {
    _id: string;
    username: string;
}

export interface AuthContextType {
    userToken: string | null;
    userData: User | null;
    loading: boolean;

    login: (
        username: string,
        password: string
    ) => Promise<void>;

    signup: (
        username: string,
        password: string
    ) => Promise<void>;

    logout: () => Promise<void>;
}