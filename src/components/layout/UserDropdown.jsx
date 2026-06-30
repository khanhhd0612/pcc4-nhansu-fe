import { useAuthStore } from "@/store/authStore";
import { useLogout } from "@/features/auth/hooks/useAuth";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function UserDropdown() {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const { user } = useAuthStore();
    const { mutate: logout } = useLogout();

    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const displayName = user?.name ?? "Admin User";
    const email = user?.email ?? "";
    const initials = displayName
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <div className="relative" ref={ref}>
            <button
                className="flex items-center text-gray-700 dark:text-gray-400 gap-2"
                onClick={() => setOpen((v) => !v)}
            >
                <span className="mr-1 h-11 w-11 overflow-hidden rounded-full bg-brand-500 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                    {initials}
                </span>

                <span className="text-theme-sm hidden font-medium lg:block">
                    {displayName}
                </span>

                <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`transition-transform text-gray-500 dark:text-gray-400 ${open ? "rotate-180" : ""
                        }`}
                />
            </button>

            {open && (
                <div className="shadow-theme-lg dark:bg-gray-dark absolute right-0 mt-[17px] flex w-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-3 dark:border-gray-800">
                    <div>
                        <span className="text-theme-sm block font-medium text-gray-700 dark:text-gray-400">
                            {displayName}
                        </span>
                        {email && (
                            <span className="text-theme-xs mt-0.5 block text-gray-500 dark:text-gray-400">
                                {email}
                            </span>
                        )}
                    </div>

                    <ul className="flex flex-col gap-1 border-b border-gray-200 pt-4 pb-3 dark:border-gray-800">
                        {[
                            { label: "Edit profile", to: "/profile" },
                            { label: "Account settings", to: "#=/account-settings" },
                            { label: "Support", to: "/support" },
                        ].map(({ label, to }) => (
                            <li key={label}>
                                <Link
                                    to={to}
                                    className="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => logout()}
                        className="group text-theme-sm mt-3 flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300 w-full text-left"
                    >
                        <FontAwesomeIcon
                            icon={faRightFromBracket}
                            className="text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300"
                        />
                        Sign out
                    </button>
                </div>
            )}
        </div>
    );
}
