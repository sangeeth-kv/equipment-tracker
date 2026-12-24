import apiClient from "./axios";

import type { User, LoginInput } from "../types/auth.types";
import type { ApiResponse } from "../types/api.types";


export const login=async (data:LoginInput)=>{

    const response=await apiClient.post<ApiResponse<User>>("/auth/login",data)

    return response.data.data

}


export const logout=async ()=>{

    const response=await apiClient.post<ApiResponse<null>>("/auth/logout")

    return response.data.data

}


export const me=async ()=>{

    const response=await apiClient.get<ApiResponse<User>>("/auth/me")

    return response.data.data

}