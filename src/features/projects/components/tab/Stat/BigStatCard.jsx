import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import RingChart from "./RingChart";

export default function BigStatCard({ label, value, sub, icon, iconClass, ring, ringColor }) {
    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm dark:shadow-none flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg shrink-0 ${iconClass}`}>
                    <FontAwesomeIcon icon={icon} />
                </div>
                <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-0.5">{label}</p>
                    <p className="text-xl font-bold text-slate-800 dark:text-white">{value}</p>
                    {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
                </div>
            </div>
            {ring != null && (
                <div className="relative shrink-0">
                    <RingChart percentage={ring} color={ringColor || "#3b82f6"} />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200">
                        {ring}%
                    </span>
                </div>
            )}
        </div>
    );
}
