import { Waves,LogOut, LoaderCircle, Radio } from "lucide-react";
import { useCurrentUser, useLogout } from "../../hooks/useAuth";
import { toast } from "sonner";

interface HeaderProps {
    isConnected?: boolean;
}

export function Header({ isConnected = false }: HeaderProps) {

    const { data: user } = useCurrentUser();

    const logoutMutation = useLogout();

    const initials = user?.name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

    const handleLogout = () => {
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                toast.success("Logged out successfully");
            },
            onError: () => {
                toast.error("Failed to log out. Please try again.");
            },
        });
    };
    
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

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />


            <div
                className={`flex items-center gap-2 rounded-full px-3 py-1.5
                 text-xs font-medium ${
                isConnected
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
            }`}>
                <Radio
                    size={16}
                    className={isConnected ? "animate-pulse" : ""}
                />

                <span className="hidden sm:inline">
                    {isConnected ? "Live" : "Disconnected"}
                </span>
            </div>


            {/* User profile */}
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center
                    rounded-full bg-teal-100 text-sm font-bold text-teal-700">
                    {initials || "U"}
                </div>

                <div className="hidden md:block">
                    <p className="text-sm font-semibold text-slate-800">
                        {user?.name}
                    </p>

                    <p className="text-xs text-slate-500">
                        {user?.email}
                    </p>
                </div>
            </div>

            {/* Logout button */}
            <button
                type="button"
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                aria-label="Logout"
                title="Logout"
                className="flex items-center gap-2 rounded-xl border
                    border-slate-200 px-3 py-2.5 text-sm font-medium
                    text-slate-600 transition-all duration-200
                    hover:border-red-200 hover:bg-red-50 hover:text-red-600
                    disabled:cursor-not-allowed disabled:opacity-50"
            >
                {logoutMutation.isPending ? (
                    <LoaderCircle size={17} className="animate-spin" />
                ) : (
                    <LogOut size={17} />
                )}

                <span className="hidden sm:inline">
                    {logoutMutation.isPending ? "Logging out..." : "Logout"}
                </span>
            </button>

        </div>



        </div>
        </header>
    );
}