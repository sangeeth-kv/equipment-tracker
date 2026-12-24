import {useQuery,useMutation,useQueryClient,} from "@tanstack/react-query";
import {login,logout,me} from "../api/auth.api"
import type { User } from "../types/auth.types";
import { socket } from "../lib/socket";

import { equipmentKeys } from "./useEquipment";

export const authKeys = {
    all: ["auth"] as const,
    me: ["auth", "me"] as const,
};


export const useCurrentUser = () => {
    return useQuery<User | null>({
        queryKey: authKeys.me,
        queryFn: me,
        retry: false,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: true,
    })
    
}

export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: login,

        onSuccess: (user) => {
            queryClient.setQueryData(authKeys.me, user);
        },
    })


}


export const useLogout = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,

        onSuccess: async () => {
            socket.disconnect();

            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: equipmentKeys.all,
                }),
                queryClient.cancelQueries({
                    queryKey: authKeys.me,
                }),
            ]);

            queryClient.setQueryData(authKeys.me, null);

            queryClient.removeQueries({
                queryKey: equipmentKeys.all,
            });
        },
    });
};