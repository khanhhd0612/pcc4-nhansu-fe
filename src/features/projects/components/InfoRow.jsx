import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function InfoRow({ label, value, mono, icon }) {
    if (value === null || value === undefined || value === "") return null;
    return (
        <div className="flex items-start justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0 gap-4">
            <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                {icon && <FontAwesomeIcon icon={icon} className="text-slate-400 dark:text-slate-600 text-[10px]" />}
                {label}
            </span>
            <span className={`text-xs text-right break-all ${mono ? "font-mono text-blue-600 dark:text-blue-400" : "text-slate-800 dark:text-slate-200"}`}>
                {value}
            </span>
        </div>
    );
}