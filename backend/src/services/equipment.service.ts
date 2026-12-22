import type { EquipmentRepo } from "../repositories/equipment.repository.js";
import type {CreateEquipmentInput,UpdateEquipmentInput} from "../validators/equipment.validator.js";
import { AppError } from "../utils/AppError.js";


export class EquipmentService {

    private readonly equipmentRepo:EquipmentRepo;

    constructor(equipmentRepo:EquipmentRepo){
        this.equipmentRepo=equipmentRepo;
    }

    async createEquipment(data:CreateEquipmentInput){

        return await this.equipmentRepo.create(data)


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

        return updateEquip;

    }

    async deleteEquipment(id:string){

        const delEquip=await this.equipmentRepo.deleteById(id);

        if(!delEquip){
           throw new AppError("Equipment not found",404);
        }

        return delEquip;
    }

}