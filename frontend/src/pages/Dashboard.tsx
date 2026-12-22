import { useState } from "react";
import { Plus, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { equipmentFormSchema } from "../validators/equipment.validator";
import {
    useGetAllEquipment,
    useCreateEquipment,
    useUpdateEquipment,
    useDeleteEquipment,
} from "../hooks/useEquipment";

import { Header } from "../components/layout/Header";
import { EquipmentStats } from "../components/equipment/EquipmentStats";
import { EquipmentFilters } from "../components/equipment/EquipmentFilters";
import { EquipmentTable } from "../components/equipment/EquipmentTable";
import { Footer } from "../components/layout/Footer";
import type { Equipment } from "../types/equipment.types";
import { EquipmentFormModal } from "../components/equipment/EquipmentFormModal";
import { DeleteConfirmModal } from "../components/common/DeleteConfirmModal";
import { useEquipmentSocket } from "../hooks/useEquipmentSocket";

export function DashBoard() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("ALL");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
    const [deleteTarget, setDeleteTarget] =useState<Equipment | null>(null);
    const [errors, setErrors] = useState<{ name?: string; type?: string; status?: string;}>({});
    const createMutation = useCreateEquipment();
    const updateMutation = useUpdateEquipment();
    const deleteMutation = useDeleteEquipment();
    const { isConnected } = useEquipmentSocket();

    const handleCreate = () => {
        setSelectedEquipment(null);
        setIsFormOpen(true);
    };
    const handleEdit = (item: Equipment) => {
        setSelectedEquipment(item);
        setIsFormOpen(true);
    }
    const handleClose = () => {
        setIsFormOpen(false);
        setSelectedEquipment(null);
        setErrors({});
    }
    const handleDelete = (item: Equipment) => {
        setDeleteTarget(item);
    }

    const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const data = Object.fromEntries(formData.entries());

        const result = equipmentFormSchema.safeParse(data);

        console.log("result after form submission : ",result);
        
        if (!result.success) {
             const fieldErrors = z.flattenError(result.error).fieldErrors;

            setErrors({
                name: fieldErrors.name?.[0] ?? "",
                type: fieldErrors.type?.[0] ?? "",
                status: fieldErrors.status?.[0] ?? "",
            });

            return;
        }

        setErrors({});

        if(selectedEquipment){
            updateMutation.mutate(
                {
                    id: selectedEquipment._id,
                    data: result.data,
                },
                {
                    onSuccess: () => {
                        toast.success("Equipment updated successfully");
                        handleClose();
                    },
                    onError: () => {
                        toast.error("Failed to update equipment");
                    },
                }
            );
        }else{
            createMutation.mutate(result.data, {
                onSuccess: () => {
                    toast.success("Equipment created successfully");
                    handleClose();
                },
                onError: () => {
                    toast.error("Failed to create equipment");
                }, 
            });
        }

    };

    const handleConfirmDelete = () => {
        if (!deleteTarget) return;
    
        deleteMutation.mutate(deleteTarget._id, {
            onSuccess: () => {
                toast.success("Equipment deleted successfully");
                setDeleteTarget(null);
            },
            onError: () => {
                toast.error("Failed to delete equipment");
            },
        });
    };

    const {
        data: equipment = [],
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useGetAllEquipment();

    const searchTerm = search.trim().toLowerCase();

    const filteredEquipment = equipment.filter((item) => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm) ||
            item.type.toLowerCase().includes(searchTerm);

        const matchesStatus =
            status === "ALL" || item.status === status;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="flex min-h-screen flex-col bg-background">
            
            <Header isConnected={isConnected} />

            {isFormOpen && (
                <EquipmentFormModal
                    equipment={selectedEquipment}
                    isPending={
                        createMutation.isPending ||
                        updateMutation.isPending
                    }
                    onClose={handleClose}
                    onSubmit={handleSubmit}
                    errors={errors}
                />
                )
            }

            {deleteTarget && (
                <DeleteConfirmModal
                    equipmentName={deleteTarget.name}
                    isPending={deleteMutation.isPending}
                    onClose={() => setDeleteTarget(null)}
                    onConfirm={handleConfirmDelete}
                />
                )
            }

            <main className="mx-auto w-full max-w-7xl flex-1 space-y-7 px-4 py-8 sm:px-6 lg:px-8">

                {/* Page heading */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Equipment Inventory
                        </h2>

                        <p className="mt-1.5 text-sm text-slate-500">
                            Monitor and manage your operational equipment.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleCreate}
                        className="inline-flex items-center justify-center
                            gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm
                            font-semibold text-white shadow-sm
                            hover:bg-teal-700 active:bg-teal-800"
                    >
                        <Plus size={18} />
                        Add Equipment
                    </button>
                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-32 animate-pulse rounded-2xl bg-slate-200"
                                />
                            ))}
                        </div>

                        <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
                    </div>
                )}

                {/* Error */}
                {isError && (
                    <div className="flex flex-col items-center rounded-2xl border border-red-100 bg-white px-6 py-16">
                        <AlertCircle size={36} className="text-red-500" />

                        <h3 className="mt-4 font-semibold">
                            Unable to load equipment
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Check your connection and try again.
                        </p>

                        <button
                            onClick={() => refetch()}
                            className="mt-5 flex items-center gap-2 rounded-xl
                                bg-teal-600 px-5 py-2.5 text-sm text-white
                                hover:bg-teal-700"
                        >
                            <RefreshCw size={16} />
                            Try Again
                        </button>
                    </div>
                )}

                {/* Dashboard content */}
                {!isLoading && !isError && (
                    <>
                        <EquipmentStats equipment={equipment} />

                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                            <div className="flex items-center justify-between px-6 pt-6">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-semibold text-slate-800">
                                        All Equipment
                                    </h3>

                                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                        {filteredEquipment.length}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    aria-label="Refresh equipment"
                                    disabled={isFetching}
                                    onClick={() => refetch()}
                                    className="rounded-lg p-2 text-slate-500
                                        hover:bg-slate-100 hover:text-teal-600"
                                >
                                    <RefreshCw
                                        size={18}
                                        className={isFetching ? "animate-spin" : ""}
                                    />
                                </button>
                            </div>

                            <EquipmentFilters
                                search={search}
                                status={status}
                                onSearchChange={setSearch}
                                onStatusChange={setStatus}
                            />

                            <EquipmentTable
                                equipment={filteredEquipment}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />

                            <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
                                Showing {filteredEquipment.length} of{" "}
                                {equipment.length} equipment items
                            </div>
                        </section>
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}