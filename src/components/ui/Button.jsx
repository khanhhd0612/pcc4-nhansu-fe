import { cn } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const baseClass =
    "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/40";

const variants = {
    outline:
        "gap-2 px-3 py-2 text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-800 dark:hover:text-white",

    blue:
        "gap-1.5 px-3 py-1.5 text-xs border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/20",

    red:
        "gap-2 px-3 py-2 text-xs border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20",

    cancel:
        "px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 bg-white dark:bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200",

    green: "gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20",
    save:
        "px-4 py-2 text-sm border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/25",
};
const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
};

export default function Button({
    children,
    type,
    variant = "outline",
    size = "md",
    icon,
    iconRight,
    className,
    ...props
}) {
    return (
        <button
            type={type || "button"}
            className={cn(baseClass, variants[variant], className, sizes[size],)}
            {...props}
        >
            {icon && <FontAwesomeIcon icon={icon} className="text-sm" />}
            {children}
            {iconRight && <FontAwesomeIcon icon={iconRight} className="text-sm" />}
        </button>
    );
}
