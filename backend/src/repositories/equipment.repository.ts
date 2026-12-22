import { EquipmentModel } from "../models/equipment.model.js";
import type { CreateEquipmentInput, UpdateEquipmentInput } from "../validators/equipment.validator.js";


export class EquipmentRepo{


    async create(data:CreateEquipmentInput){
        return EquipmentModel.create(data);
    }

    async findAll(){
        return EquipmentModel.find().sort({createdAt:1}).lean();
    }

    async findById(id:string){
        return EquipmentModel.findById(id).lean();
    }

    async updateById(id:string,data:UpdateEquipmentInput){
        return EquipmentModel.findByIdAndUpdate(id,{ $set: data },{returnDocument:"after",runValidators:true})
    }

    async deleteById(id:string){
        return EquipmentModel.findByIdAndDelete(id).lean();
    }
}