import { useEffect, useRef } from "react";
import {
    Trash2,
    TriangleAlert,
    LoaderCircle,
    X,
} from "lucide-react";

interface DeleteConfirmModalProps {
    equipmentName: string;
    isPending: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export function DeleteConfirmModal({
    equipmentName,
    isPending,
    onClose,
    onConfirm,
}: DeleteConfirmModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();

        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="delete-title"
            onCancel={(event) => {
                event.preventDefault();
                if (!isPending) onClose();
            }}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)]
                max-w-md rounded-2xl bg-white p-0 shadow-2xl
                backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm"
        >
            <div className="relative p-7 text-center">
                <button
                    type="button"
                    aria-label="Close dialog"
                    onClick={onClose}
                    disabled={isPending}
                    className="absolute top-4 right-4 rounded-lg
                        p-2 text-slate-400 hover:bg-slate-100"
                >
                    <X size={18} />
                </button>

                <div className="mx-auto flex h-16 w-16 items-center
                    justify-center rounded-full bg-red-50
                    ring-8 ring-red-50/50"
                >
                    <TriangleAlert size={30} className="text-red-500" />
                </div>

                <h2
                    id="delete-title"
                    className="mt-6 text-xl font-semibold text-slate-900"
                >
                    Delete equipment?
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold break-words text-slate-800">
                        {equipmentName}
                    </span>
                    ?
                </p>

                <p className="mt-1 text-sm text-slate-500">
                    This action cannot be undone.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                        className="rounded-xl border border-slate-200
                            bg-white py-3 text-sm font-medium
                            text-slate-700 hover:bg-slate-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isPending}
                        className="inline-flex items-center justify-center
                            gap-2 rounded-xl bg-red-600 py-3
                            text-sm font-medium text-white hover:bg-red-700"
                    >
                        {isPending ? (
                            <LoaderCircle
                                size={17}
                                className="animate-spin"
                            />
                        ) : (
                            <Trash2 size={17} />
                        )}

                        {isPending ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </dialog>
    );
}