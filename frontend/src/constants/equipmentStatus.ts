export const EQUIPMENT_STATUSES = [
    "AVAILABLE",
    "IN_USE",
    "PENDING",
    "MAINTENANCE",
    "DAMAGED",
] as const;

export type EquipmentStatus = typeof EQUIPMENT_STATUSES[number];

export const EQUIPMENT_STATUS_LABELS: Record<EquipmentStatus, string> = {
    AVAILABLE: "Available",
    IN_USE: "In Use",
    PENDING: "Pending",
    MAINTENANCE: "Maintenance",
    DAMAGED: "Damaged",
};