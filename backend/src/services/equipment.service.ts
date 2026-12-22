import type { EquipmentRepo } from "../repositories/equipment.repository.js";
import type {CreateEquipmentInput,UpdateEquipmentInput} from "../validators/equipment.validator.js";
import { AppError } from "../utils/AppError.js";
import type { EquipmentSocket } from "../sockets/equipment.socket.js";


export class EquipmentService {

    private readonly equipmentRepo:EquipmentRepo;
    private readonly equipmentSocket: EquipmentSocket;

    constructor(equipmentRepo:EquipmentRepo,equipmentSocket:EquipmentSocket){
        this.equipmentRepo=equipmentRepo;
         this.equipmentSocket = equipmentSocket;
    }

    async createEquipment(data:CreateEquipmentInput){

        const equipment = await this.equipmentRepo.create(data);

        this.equipmentSocket.created(equipment);

        return equipment;
    }

    async getAllEquipment(){

        const allEquip=await this.equipmentRepo.findAll();
        
        return allEquip;

    }

    async getEquipmentById(id:string){

        const equip=await this.equipmentRepo.findById(id);

        if(!equip){
            throw new AppError("Equipment not found",404);
        }

        return equip;
    }

    async updateEquipment(id:string,data:UpdateEquipmentInput){

        const updateEquip=await this.equipmentRepo.updateById(id,data);

        if (!updateEquip) {
            throw new AppError("Equipment not found", 404);
        }

        this.equipmentSocket.updated(updateEquip);

        return updateEquip;

    }

    async deleteEquipment(id:string){

        const delEquip=await this.equipmentRepo.deleteById(id);

        if(!delEquip){
           throw new AppError("Equipment not found",404);
        }

        this.equipmentSocket.deleted(id);

        return delEquip;
    }

}