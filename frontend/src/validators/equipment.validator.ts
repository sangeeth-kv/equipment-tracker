import { z } from "zod";
import { EQUIPMENT_STATUSES } from "../constants/equipmentStatus";

export const equipmentFormSchema = z.object({
    name: z.string()
        .trim()
        .min(2, "Equipment name must contain at least 2 characters")
        .max(100, "Equipment name cannot exceed 100 characters"),

    type: z.string()
        .trim()
        .min(2, "Equipment type must contain at least 2 characters")
        .max(50, "Equipment type cannot exceed 50 characters"),

    status: z.enum(EQUIPMENT_STATUSES),
});

export type EquipmentFormInput = z.infer<typeof equipmentFormSchema>;