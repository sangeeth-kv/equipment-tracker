import {useQuery,useMutation,useQueryClient,} from "@tanstack/react-query";

import {getAllEquipment,getEquipmentById,createEquipment,updateEquipment,deleteEquipment,} from "../api/equipment.api";

import type { UpdateEquipmentInput } from "../types/equipment.types";

export const equipmentKeys = {
    all: ["equipment"] as const,
    list: ["equipment", "list"] as const,
    detail: (id: string) => ["equipment", "detail", id] as const,
};

export const useGetAllEquipment = () => {
    return useQuery({
        queryKey: equipmentKeys.list,
        queryFn: getAllEquipment,
    });
};

export const useGetEquipmentById =(id:string)=>{
    return useQuery({
        queryKey:equipmentKeys.detail(id),
        queryFn: () => getEquipmentById(id),
        enabled:Boolean(id)
    })
}


export const useCreateEquipment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createEquipment,

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: equipmentKeys.list,
            });
        },
    });
};

interface UpdateEquipmentPayload {
    id: string;
    data: UpdateEquipmentInput;
}

export const useUpdateEquipment =()=>{

    const queryClient=useQueryClient()

    return useMutation({
        mutationFn:({id,data}:UpdateEquipmentPayload)=>
            updateEquipment(id,data),
        
        onSuccess:async (_,variables)=>{
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: equipmentKeys.list,
                }),
                queryClient.invalidateQueries({
                    queryKey: equipmentKeys.detail(variables.id),
                }),
            ]);
        }

    })

}

export const useDeleteEquipment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteEquipment,

        onSuccess: (_, id) => {
            queryClient.removeQueries({
                queryKey: equipmentKeys.detail(id),
                exact: true,
            });

            return queryClient.invalidateQueries({
                queryKey: equipmentKeys.list,
            });
        },
    });
};