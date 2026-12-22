import { Waves, Radio, UserRound } from "lucide-react";

interface HeaderProps {
    isConnected?: boolean;
}

export function Header({ isConnected = false }: HeaderProps) {
    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-teal-600 p-2.5 text-white">
                        <Waves size={25} />
                    </div>

                    <div>
                        <h1 className="text-base font-bold tracking-tight sm:text-lg">
                            Equipment Tracker
                        </h1>

                        <p className="hidden text-xs text-slate-500 sm:block">
                            Operations Dashboard
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div
                        className={`flex items-center gap-2 rounded-full px-3 py-1.5
                            text-xs font-medium ${
                            isConnected
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                        }`}
                    >
                        <Radio
                            size={15}
                            className={isConnected ? "animate-pulse" : ""}
                        />

                        {isConnected ? "Live" : "Offline"}
                    </div>

                    <div className="hidden h-7 w-px bg-slate-200 sm:block" />

                    <div className="hidden rounded-full bg-slate-100 p-2.5 text-slate-600 sm:block">
                        <UserRound size={19} />
                    </div>
                </div>

            </div>
        </header>
    );
}