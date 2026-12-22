import { useEffect, useRef } from "react";
import { Box, X, LoaderCircle, Save } from "lucide-react";

import {
    EQUIPMENT_STATUSES,
    EQUIPMENT_STATUS_LABELS,
} from "../../constants/equipmentStatus";

import type { Equipment } from "../../types/equipment.types";

interface EquipmentFormModalProps {
    equipment?: Equipment | null;
    isPending: boolean;
    onClose: () => void;
    onSubmit: React.FormEventHandler<HTMLFormElement>;
    errors?: {
        name?: string;
        type?: string;
        status?: string;
    };
}

export function EquipmentFormModal({
    equipment,
    isPending,
    onClose,
    onSubmit,
    errors,
}: EquipmentFormModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const isEditing = Boolean(equipment);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();

        return () => dialog?.close();
    }, []);

    const inputStyle = `
        w-full rounded-xl border border-slate-200
        bg-white px-4 py-3 text-sm text-slate-800
        placeholder:text-slate-400 outline-none
        transition-all duration-200
        focus:border-teal-500 focus:ring-4 focus:ring-teal-50
    `;

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="equipment-form-title"
            onCancel={(event) => {
                event.preventDefault();
                if (!isPending) onClose();
            }}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)]
                max-w-lg rounded-2xl bg-white p-0 shadow-2xl
                backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm"
        >
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                        <Box size={23} />
                    </div>

                    <div>
                        <h2
                            id="equipment-form-title"
                            className="text-lg font-semibold text-slate-900"
                        >
                            {isEditing ? "Edit Equipment" : "Add Equipment"}
                        </h2>

                        <p className="mt-0.5 text-xs text-slate-500">
                            {isEditing
                                ? "Update the equipment details."
                                : "Register equipment in your inventory."}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={isPending}
                    aria-label="Close dialog"
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={onSubmit}>
                <fieldset disabled={isPending} className="space-y-5 p-6">

                    <div>
                        <label
                            htmlFor="equipment-name"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Equipment Name
                            <span className="ml-1 text-red-500">*</span>
                        </label>

                        <input
                            id="equipment-name"
                            name="name"
                            type="text"
                            defaultValue={equipment?.name}
                            placeholder="e.g. Underwater Camera 01"
                            className={inputStyle}
                            required
                            minLength={2}
                            maxLength={100}
                        />

                        {errors?.name && (
                            <p className="mt-1.5 text-xs text-red-600">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="equipment-type"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Equipment Type
                            <span className="ml-1 text-red-500">*</span>
                        </label>

                        <input
                            id="equipment-type"
                            name="type"
                            type="text"
                            defaultValue={equipment?.type}
                            placeholder="e.g. Camera, Sensor, Thruster"
                            className={inputStyle}
                            required
                            minLength={2}
                            maxLength={50}
                        />

                        {errors?.type && (
                            <p className="mt-1.5 text-xs text-red-600">
                                {errors.type}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="equipment-status"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Equipment Status
                            <span className="ml-1 text-red-500">*</span>
                        </label>

                        <select
                            id="equipment-status"
                            name="status"
                            defaultValue={equipment?.status ?? "AVAILABLE"}
                            className={inputStyle}
                            required
                        >
                            {EQUIPMENT_STATUSES.map((status) => (
                                <option key={status} value={status}>
                                    {EQUIPMENT_STATUS_LABELS[status]}
                                </option>
                            ))}
                        </select>

                        {errors?.status && (
                            <p className="mt-1.5 text-xs text-red-600">
                                {errors.status}
                            </p>
                        )}
                    </div>
                </fieldset>

                <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        className="rounded-xl border border-slate-200
                            bg-white px-5 py-2.5 text-sm font-medium
                            text-slate-700 hover:bg-slate-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="inline-flex items-center gap-2 rounded-xl
                            bg-teal-600 px-5 py-2.5 text-sm font-medium
                            text-white hover:bg-teal-700"
                    >
                        {isPending ? (
                            <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                            <Save size={17} />
                        )}

                        {isPending
                            ? "Saving..."
                            : isEditing
                              ? "Save Changes"
                              : "Add Equipment"}
                    </button>
                </div>
            </form>
        </dialog>
    );
}