import type { Server } from "socket.io";
import type { Equipment } from "../models/equipment.model.js";
import { SocketEvents } from "../constants/socketEvents.js";


export class EquipmentSocket{

    private readonly io:Server;

    constructor(io:Server){
        this.io=io;
    }

    created(equipment:Equipment){
        this.io.emit(SocketEvents.EquipmentCreated,equipment)
    }

    updated(equipment:Equipment){
        this.io.emit(SocketEvents.EquipmentUpdated,equipment)
    }

    deleted(id:string){
        this.io.emit(SocketEvents.EquipmentDeleted,id)
    }
}