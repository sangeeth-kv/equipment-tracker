import type { EquipmentStatus } from "../constants/equipmentStatus";

export interface Equipment {
    _id: string;
    name: string;
    type: string;
    status: EquipmentStatus;
    createdAt: string;
    updatedAt: string;
}

export type CreateEquipmentInput = Pick<
    Equipment,
    "name" | "type" | "status"
>;

export type UpdateEquipmentInput = Partial<CreateEquipmentInput>;