import apiClient from "./axios";

import type { ApiResponse } from "../types/api.types";

import type {
    Equipment,
    CreateEquipmentInput,
    UpdateEquipmentInput,
} from "../types/equipment.types";

export const getAllEquipment=async () => {

    const response=await apiClient.get<ApiResponse<Equipment[]>>(
        "/equipment"
    );

    console.log("get all Equip Response : ",response)
    return response.data.data
}

export const getEquipmentById=async (id:string) => {

    const response=await apiClient.get<ApiResponse<Equipment>>(
        `/equipment/${id}`
    );

    return response.data.data
}


export const createEquipment=async (data:UpdateEquipmentInput) => {

    const response=await apiClient.post<ApiResponse<Equipment>>(
        `/equipment`,data
    );

    return response.data.data
}


export const updateEquipment=async (id:string,data:UpdateEquipmentInput) => {

    const response=await apiClient.patch<ApiResponse<Equipment>>(
        `/equipment/${id}`,data
    );

    return response.data.data
}


export const deleteEquipment=async (id:string) => {

    const response=await apiClient.delete<ApiResponse<Equipment>>(
        `/equipment/${id}`
    );

    return response.data.data
}






