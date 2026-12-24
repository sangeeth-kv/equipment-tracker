import { useState } from "react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {Waves,Mail,Lock,Eye,EyeOff,ArrowRight,LoaderCircle,} from "lucide-react"

import { useLogin } from "../hooks/useAuth"
import {loginSchema,type LoginFormInput,} from "../validators/auth.validator"


export function Login(){

    const [showPassword, setShowPassword] = useState(false);
    const loginMutation = useLogin();
    const {register,handleSubmit,formState:{errors}} =useForm<LoginFormInput>({resolver:zodResolver(loginSchema),defaultValues:{email:"",password:""}})

    const onSubmit = (data: LoginFormInput) => {
        loginMutation.mutate(data);
    };
    
    return (
        <div className="flex min-h-screen bg-white">

            {/* Left branding panel */}
            <section className="relative hidden w-1/2 flex-col justify-between
                overflow-hidden bg-slate-950 p-12 lg:flex xl:p-16">

                {/* Background decoration */}
                <div className="absolute inset-0 bg-linear-to-br
                    from-slate-950 via-slate-900 to-teal-950" />

                <div className="absolute -right-40 -bottom-40 h-150 w-150
                    rounded-full bg-teal-500/10 blur-3xl" />

                <div className="absolute top-1/4 -left-32 h-96 w-96
                    rounded-full bg-cyan-500/10 blur-3xl" />

                {/* Branding */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="rounded-xl bg-teal-500 p-3 text-white">
                        <Waves size={26} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-white">
                            Equipment Tracker
                        </h1>

                        <p className="text-xs tracking-wide text-slate-400">
                            Operations Dashboard
                        </p>
                    </div>
                </div>

                {/* Main content */}
                <div className="relative z-10 max-w-lg">
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full
                        border border-teal-400/20 bg-teal-400/10 px-4 py-2">

                        <span className="h-2 w-2 rounded-full bg-teal-400" />

                        <span className="text-xs font-medium text-teal-300">
                            Real-time equipment monitoring
                        </span>
                    </div>

                    <h2 className="text-4xl leading-tight font-bold
                        tracking-tight text-white xl:text-5xl">
                        Manage your equipment
                        <span className="block text-teal-400">
                            with confidence.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
                        Track equipment availability, monitor maintenance
                        and keep your team synchronized with live status updates.
                    </p>
                </div>

                {/* Decorative waves */}
                <svg
                    viewBox="0 0 800 220"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 w-full"
                >
                    {Array.from({ length: 12 }).map((_, index) => (
                        <path
                            key={index}
                            d={`M-50 ${60 + index * 12}
                                C150 ${-30 + index * 12},
                                350 ${190 + index * 12},
                                550 ${80 + index * 12}
                                S800 ${30 + index * 12},
                                900 ${110 + index * 12}`}
                            stroke="#2dd4bf"
                            strokeOpacity={0.08 + index * 0.008}
                            strokeWidth="1.5"
                        />
                    ))}
                </svg>

                <p className="relative z-10 text-xs text-slate-400">
                    © {new Date().getFullYear()} Equipment Tracker
                </p>
            </section>

            {/* Right login panel */}
            <main className="flex w-full items-center justify-center
                px-6 py-12 sm:px-12 lg:w-1/2">

                <div className="w-full max-w-md">

                    {/* Mobile branding */}
                    <div className="mb-10 flex items-center gap-3 lg:hidden">
                        <div className="rounded-xl bg-teal-600 p-3 text-white">
                            <Waves size={25} />
                        </div>

                        <h1 className="text-xl font-bold text-slate-900">
                            Equipment Tracker
                        </h1>
                    </div>

                    <div className="mb-9">
                        <h2 className="text-3xl font-bold tracking-tight
                            text-slate-900 sm:text-4xl">
                            Welcome back
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Sign in to access your equipment dashboard.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                        noValidate
                    >

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Email address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute top-1/2 left-4
                                        -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="Enter your email"
                                    {...register("email")}
                                    className={`w-full rounded-xl border bg-white
                                        py-3.5 pr-4 pl-12 text-sm text-slate-900
                                        outline-none transition-all duration-200
                                        placeholder:text-slate-400
                                        focus:ring-4 ${
                                            errors.email
                                                ? "border-red-400 focus:ring-red-50"
                                                : "border-slate-200 focus:border-teal-500 focus:ring-teal-50"
                                        }`}
                                />
                            </div>

                            {errors.email && (
                                <p className="mt-1.5 text-xs text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute top-1/2 left-4
                                        -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    {...register("password")}
                                    className={`w-full rounded-xl border bg-white
                                        px-12 py-3.5 text-sm text-slate-900
                                        outline-none transition-all duration-200
                                        placeholder:text-slate-400
                                        focus:ring-4 ${
                                            errors.password
                                                ? "border-red-400 focus:ring-red-50"
                                                : "border-slate-200 focus:border-teal-500 focus:ring-teal-50"
                                        }`}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                    className="absolute top-1/2 right-4
                                        -translate-y-1/2 text-slate-400
                                        transition-colors hover:text-slate-700"
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1.5 text-xs text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Server error */}
                        {loginMutation.isError && (
                            <div
                                role="alert"
                                className="rounded-xl border border-red-200
                                    bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                Unable to sign in. Check your credentials
                                and try again.
                            </div>
                        )}

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loginMutation.isPending}
                            className="group flex w-full items-center justify-center
                                gap-2 rounded-xl bg-teal-600 px-5 py-3.5
                                text-sm font-semibold text-white shadow-sm
                                transition-all duration-200 hover:bg-teal-700
                                active:scale-[0.99] disabled:cursor-not-allowed
                                disabled:opacity-60"
                        >
                            {loginMutation.isPending ? (
                                <>
                                    <LoaderCircle
                                        size={19}
                                        className="animate-spin"
                                    />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <ArrowRight
                                        size={18}
                                        className="transition-transform
                                            group-hover:translate-x-1"
                                    />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 border-t border-slate-100 pt-6">
                        <div className="flex items-center justify-center
                            gap-2 text-xs text-slate-500">
                            <Lock size={14} />
                            Authorized personnel only
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}