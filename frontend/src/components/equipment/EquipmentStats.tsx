import {
    Boxes,
    CircleCheck,
    Activity,
    Clock,
    Wrench,
    TriangleAlert,
} from "lucide-react";

import type { Equipment } from "../../types/equipment.types";

interface EquipmentStatsProps {
    equipment: Equipment[];
}

export function EquipmentStats({ equipment }: EquipmentStatsProps) {
    const stats = [
        {
            title: "Total Equipment",
            value: equipment.length,
            icon: Boxes,
            color: "text-slate-700",
            background: "bg-slate-100",
        },
        {
            title: "Available",
            value: equipment.filter(
                (item) => item.status === "AVAILABLE"
            ).length,
            icon: CircleCheck,
            color: "text-emerald-600",
            background: "bg-emerald-50",
        },
        {
            title: "In Use",
            value: equipment.filter(
                (item) => item.status === "IN_USE"
            ).length,
            icon: Activity,
            color: "text-blue-600",
            background: "bg-blue-50",
        },
        {
            title: "Pending",
            value: equipment.filter(
                (item) => item.status === "PENDING"
            ).length,
            icon: Clock,
            color: "text-amber-600",
            background: "bg-amber-50",
        },
        {
            title: "Maintenance",
            value: equipment.filter(
                (item) => item.status === "MAINTENANCE"
            ).length,
            icon: Wrench,
            color: "text-orange-600",
            background: "bg-orange-50",
        },
        {
            title: "Damaged",
            value: equipment.filter(
                (item) => item.status === "DAMAGED"
            ).length,
            icon: TriangleAlert,
            color: "text-red-600",
            background: "bg-red-50",
        },
    ];

    return (
        <section className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className="rounded-2xl border border-slate-200
                            bg-white p-5 shadow-sm transition-all
                            duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                        <div className="flex items-center justify-between">
                            <div className={`rounded-xl p-2.5 ${stat.background}`}>
                                <Icon size={21} className={stat.color} />
                            </div>

                            <span className="text-3xl font-bold tracking-tight text-slate-900">
                                {stat.value}
                            </span>
                        </div>

                        <p className="mt-4 text-sm font-medium text-slate-500">
                            {stat.title}
                        </p>
                    </div>
                );
            })}
        </section>
    );
}