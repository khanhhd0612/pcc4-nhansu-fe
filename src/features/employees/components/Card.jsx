import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Card({ title, icon, accent = "indigo", children }) {
    const cls = {
        indigo: "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 dark:text-indigo-400",
        emerald: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 dark:text-emerald-400",
        amber: "bg-amber-50 dark:bg-amber-900/30 text-amber-500 dark:text-amber-400",
    };
    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${cls[accent]}`}>
                    <FontAwesomeIcon icon={icon} className="text-xs" />
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">{title}</h3>
            </div>
            {children}
        </div>
    );
}