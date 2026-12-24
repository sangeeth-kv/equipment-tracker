import { Navigate, Outlet } from "react-router";
import { useCurrentUser } from "../../hooks/useAuth";
import { LoaderCircle } from "lucide-react";
import axios from "axios";

export function ProtectedRoute() {

    const {data: user,isPending,isError,error,refetch,} = useCurrentUser();

    if (isPending) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <LoaderCircle
                    size={36}
                    className="animate-spin text-teal-600"
                />
            </div>
        );
    }

    if (isError) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            return <Navigate to="/login" replace />;
        }

        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4">
                <p className="text-slate-600">
                    Unable to verify.
                </p>

                <button
                    onClick={() => refetch()}
                    className="rounded-xl bg-teal-600 px-5 py-2 text-white"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}