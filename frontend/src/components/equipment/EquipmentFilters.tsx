import { Search, SlidersHorizontal } from "lucide-react";
import {
    EQUIPMENT_STATUSES,
    EQUIPMENT_STATUS_LABELS,
} from "../../constants/equipmentStatus";

interface EquipmentFiltersProps {
    search: string;
    status: string;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: string) => void;
}

export function EquipmentFilters({
    search,
    status,
    onSearchChange,
    onStatusChange,
}: EquipmentFiltersProps) {
    return (
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="relative w-full sm:max-w-sm">
                <Search
                    size={18}
                    className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="search"
                    aria-label="Search equipment"
                    placeholder="Search equipment by name or type..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full rounded-xl border border-slate-200
                        bg-slate-50 py-2.5 pr-4 pl-10 text-sm
                        transition-colors placeholder:text-slate-400
                        focus:border-teal-500 focus:bg-white"
                />
            </div>

            <div className="relative">
                <SlidersHorizontal
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
                />

                <select
                    aria-label="Filter by status"
                    value={status}
                    onChange={(e) => onStatusChange(e.target.value)}
                    className="w-full cursor-pointer rounded-xl border
                        border-slate-200 bg-white py-2.5 pr-8 pl-10
                        text-sm text-slate-600 sm:w-48"
                >
                    <option value="ALL">All statuses</option>

                    {EQUIPMENT_STATUSES.map((item) => (
                        <option key={item} value={item}>
                            {EQUIPMENT_STATUS_LABELS[item]}
                        </option>
                    ))}
                </select>
            </div>

        </div>
    );
}