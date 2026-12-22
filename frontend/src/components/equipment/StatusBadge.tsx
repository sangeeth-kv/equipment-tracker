import {
    EQUIPMENT_STATUS_LABELS,
    type EquipmentStatus,
} from "../../constants/equipmentStatus";

interface StatusBadgeProps {
    status: EquipmentStatus;
}

const statusStyles: Record<EquipmentStatus, string> = {
    AVAILABLE:
        "bg-emerald-50 text-emerald-700 ring-emerald-200",
    IN_USE:
        "bg-blue-50 text-blue-700 ring-blue-200",
    PENDING:
        "bg-amber-50 text-amber-700 ring-amber-200",
    MAINTENANCE:
        "bg-orange-50 text-orange-700 ring-orange-200",
    DAMAGED:
        "bg-red-50 text-red-700 ring-red-200",
};

export function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full
                px-3 py-1 text-xs font-medium whitespace-nowrap
                ring-1 ring-inset ${statusStyles[status]}`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />

            {EQUIPMENT_STATUS_LABELS[status]}
        </span>
    );
}