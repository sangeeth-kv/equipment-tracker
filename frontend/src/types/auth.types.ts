export interface User {
    id: string;
    name: string;
    email: string;
}

export interface LoginInput {
    email: string;
    password: string;
}