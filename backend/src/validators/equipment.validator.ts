import { z } from "zod";
import { EquipmentStatus } from "../constants/equipmentStatus.js";

export const createEquipmentSchema=z.strictObject(
    {
        name:z.string().trim().min(2).max(100),
        type:z.string().trim().min(2).max(50),
        status:z.enum(EquipmentStatus)
    }
)


export const updateEquipmentSchema=createEquipmentSchema.partial().refine((d)=> Object.keys(d).length > 0,{
    message:"At least one field is required"
})


export const equipmentIdSchema=z.object(
    {
        id: z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid equipment ID")
    }
)


export type CreateEquipmentInput = z.infer<typeof createEquipmentSchema>;

export type UpdateEquipmentInput = z.infer<typeof updateEquipmentSchema>;