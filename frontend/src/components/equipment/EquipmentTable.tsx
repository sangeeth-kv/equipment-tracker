import {
    Box,
    Pencil,
    Trash2,
    PackageOpen,
} from "lucide-react";

import type { Equipment } from "../../types/equipment.types";
import { StatusBadge } from "./StatusBadge";

interface EquipmentTableProps {
    equipment: Equipment[];
    onEdit: (item: Equipment) => void;
    onDelete: (item: Equipment) => void;
}

export function EquipmentTable({
    equipment,
    onEdit,
    onDelete,
}: EquipmentTableProps) {

    if (equipment.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center px-6 py-20">
                <div className="rounded-full bg-slate-100 p-5">
                    <PackageOpen size={36} className="text-slate-400" />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-800">
                    No equipment found
                </h3>

                <p className="mt-1 text-center text-sm text-slate-500">
                    Add equipment or try changing your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-175 text-left">
                <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                        {[
                            "Equipment Name",
                            "Type",
                            "Status",
                            "Last Updated",
                            "Actions",
                        ].map((heading) => (
                            <th
                                key={heading}
                                className="px-6 py-4 text-xs font-semibold
                                    tracking-wider text-slate-500 uppercase"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                    {equipment.map((item) => (
                        <tr
                            key={item._id}
                            className="transition-colors hover:bg-slate-50"
                        >
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-teal-50 p-2.5">
                                        <Box
                                            size={19}
                                            className="text-teal-600"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {item.name}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            #{item._id.slice(-6).toUpperCase()}
                                        </p>
                                    </div>
                                </div>
                            </td>

                            <td className="px-6 py-4 text-sm text-slate-600">
                                {item.type}
                            </td>

                            <td className="px-6 py-4">
                                <StatusBadge status={item.status} />
                            </td>

                            <td className="px-6 py-4 text-sm whitespace-nowrap text-slate-500">
                                {new Date(item.updatedAt).toLocaleDateString(
                                    "en-IN",
                                    {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    }
                                )}
                            </td>

                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => onEdit(item)}
                                        aria-label={`Edit ${item.name}`}
                                        className="rounded-lg p-2 text-slate-500
                                            hover:bg-teal-50 hover:text-teal-600"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => onDelete(item)}
                                        aria-label={`Delete ${item.name}`}
                                        className="rounded-lg p-2 text-slate-500
                                            hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}