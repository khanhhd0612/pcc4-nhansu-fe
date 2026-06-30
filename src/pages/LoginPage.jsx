import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useLogin } from "@/features/auth/hooks/useAuth";
import { cn } from "@/lib/utils";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const { mutate: login, isPending, error } = useLogin();

    const [form, setForm] = useState({ userName: "", password: "" });

    const from = location.state?.from?.pathname ?? "/";

    function handleSubmit(e) {
        e.preventDefault();
        login(form, {
            onSuccess: () => navigate(from, { replace: true }),
        });
    }

    const errorMessage = error?.response?.data?.message ?? (error ? "Đăng nhập thất bại. Vui lòng thử lại." : null);

    return (
        <div className="dark bg-gray-900">
            <div className="relative p-6 bg-white dark:bg-gray-900 sm:p-0">
                <div className="flex flex-col justify-center w-full h-screen lg:flex-row">
                    <div className="flex flex-col flex-1 w-full lg:w-1/2">
                        <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <h1 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white">
                                        Đăng nhập
                                    </h1>
                                    <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                                        Vui lòng nhập tài khoản và mật khẩu để tiếp tục
                                    </p>
                                </div>

                                {errorMessage && (
                                    <div className="error-message text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                                        {errorMessage}
                                    </div>
                                )}

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Tài khoản
                                        <span className="text-red-500"> *</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={form.userName}
                                        autoComplete="username"
                                        onChange={(e) => setForm((f) => ({ ...f, userName: e.target.value }))}
                                        disabled={isPending}
                                        className={cn(
                                            "w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5",
                                            "text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors",
                                            "focus:ring-2 focus:ring-primary focus:border-transparent"
                                        )}
                                        placeholder="admin"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Mật khẩu <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "password" : "text"}
                                            required
                                            autoComplete="current-password"
                                            value={form.password}
                                            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                                            disabled={isPending}
                                            className={cn(
                                                "w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5",
                                                "text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors",
                                                "focus:ring-2 focus:ring-primary focus:border-transparent"
                                            )}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            disabled={isPending}
                                            className="absolute text-gray-500 -translate-y-1/2 right-3 top-1/2 hover:text-gray-700 dark:hover:text-white disabled:opacity-50"
                                        >
                                            <FontAwesomeIcon
                                                icon={showPassword ? faEyeSlash : faEye}
                                            />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <Link
                                        to="/reset-password"
                                        className="text-sm text-brand-500 hover:underline"
                                    >
                                        Quên mật khẩu?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isPending}
                                    className="w-full py-3 font-medium text-white rounded-lg bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {isPending ? 'Đang đăng nhập...' : 'Đăng nhập'}
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="items-center justify-center hidden w-1/2 bg-brand-950 lg:flex">
                        <div className="text-center">
                            <img
                                src="/images/logo/auth-logo.svg"
                                alt="Logo"
                                className="mx-auto mb-4"
                            />
                            <p className="text-gray-400">
                                Giao diện quản trị Tailwind CSS miễn phí & mã nguồn mở
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}