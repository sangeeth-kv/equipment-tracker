import { Waves } from "lucide-react";

export function Footer() {
    return (
        <footer className="mt-auto border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center
                justify-between gap-3 px-6 py-5 sm:flex-row"
            >
                <div className="flex items-center gap-2 text-slate-500">
                    <Waves size={17} className="text-teal-600" />

                    <span className="text-xs font-medium">
                        Equipment Tracker
                    </span>
                </div>

                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()} Equipment Management System
                </p>
            </div>
        </footer>
    );
}