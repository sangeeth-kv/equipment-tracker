import type { Request, Response } from "express";
import type { EquipmentService } from "../services/equipment.service.js";
import { sendResponse } from "../utils/ApiResponse.js";


export class EquipmentController{
    private readonly equipmentService:EquipmentService;

    constructor (equipmentService:EquipmentService){
        this.equipmentService=equipmentService;
    }

    createEquipment= async (_req:Request,res:Response)=>{

        const data = res.locals.body

        const result= await this.equipmentService.createEquipment(data);

        return sendResponse(res,201,"Equipment created successfully",result);
    }

    getAllEquipment=async (_req:Request,res:Response)=>{

        const data=await this.equipmentService.getAllEquipment();

        return sendResponse(res,200,"Equipment list retrieved successfully",data)
    }

    getEquipmentById=async (_req:Request,res:Response)=>{

        const equip = await this.equipmentService.getEquipmentById(res.locals.params.id);

        return sendResponse(res,200,"Equipment retrieved successfully",equip);
        
    }

    updateEquipment=async (_req:Request, res:Response)=>{

        const data=await this.equipmentService.updateEquipment(res.locals.params.id,res.locals.body)

        return sendResponse(res,200,"Equipment updated successfully",data)

    }

    deleteEquipment=async (_req:Request,res:Response)=>{

        const data=await this.equipmentService.deleteEquipment(res.locals.params.id)

        return sendResponse(res,200,"Equipment deleted successfully",data)
    }
}