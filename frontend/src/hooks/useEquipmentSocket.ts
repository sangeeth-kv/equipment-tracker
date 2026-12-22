import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { socket } from "../lib/socket";
import { SOCKET_EVENTS } from "../constants/socketEvents";
import { equipmentKeys } from "./useEquipment";
import type { Equipment } from "../types/equipment.types";


export const useEquipmentSocket = () => {
    const queryClient = useQueryClient();

    const [isConnected, setIsConnected] = useState(socket.connected);

    useEffect(() => {
        const onConnect = () => {
            setIsConnected(true);

            void queryClient.invalidateQueries({
                queryKey: equipmentKeys.all,
            });
        };

        const onDisconnect = () => {
            setIsConnected(false);
        };

        const onCreated = (equipment: Equipment) => {
            queryClient.setQueryData<Equipment[]>(
                 equipmentKeys.list,
                (old) => {
                    if (!old) return old;
                
                    if (old.some((item) => item._id === equipment._id)) {
                        return old;
                    }
                
                    return [...old, equipment];
                }
            )
        };

        const onUpdated = (equipment: Equipment) => {
            queryClient.setQueryData<Equipment[]>(
            equipmentKeys.list,
                (old) =>
                    old?.map((item) =>
                        item._id === equipment._id ? equipment : item
                )
            );
        };

        const onDeleted = (id: string) => {
            queryClient.setQueryData<Equipment[]>(
                equipmentKeys.list,
                (old) => old?.filter((item) => item._id !== id)
            );
        };

        socket.on("connect", onConnect);
        socket.on("disconnect", onDisconnect);

        socket.on(SOCKET_EVENTS.CREATED, onCreated);
        socket.on(SOCKET_EVENTS.UPDATED, onUpdated);
        socket.on(SOCKET_EVENTS.DELETED, onDeleted);

        socket.connect();

        return () => {
            socket.off("connect", onConnect);
            socket.off("disconnect", onDisconnect);

            socket.off(SOCKET_EVENTS.CREATED, onCreated);
            socket.off(SOCKET_EVENTS.UPDATED, onUpdated);
            socket.off(SOCKET_EVENTS.DELETED, onDeleted);

            socket.disconnect();
        };
    }, [queryClient]);

    return { isConnected };
};