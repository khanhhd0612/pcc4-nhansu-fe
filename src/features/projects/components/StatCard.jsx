import Card from "@/components/ui/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function StatCard({ stat }) {
    return (
        <Card className="p-6bg-white dark:bg-slate-900 border p-5 border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
                <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">
                    {stat.title}
                </span>

                <FontAwesomeIcon
                    icon={stat.icon}
                    className="text-primary text-lg"
                />
            </div>

            <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                </span>

                {stat.unit && (
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">
                        {stat.unit}
                    </span>
                )}
            </div>

            <div className={`mt-4 flex items-center gap-1 text-xs font-bold ${stat.trendColor}`}>
                <FontAwesomeIcon icon={stat.trendIcon} />
                <span>{stat.trend}</span>
            </div>

        </Card>
    );
}

export function StatCardSmall({ label, value, sub, icon, iconClass }) {
    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center gap-3 shadow-sm dark:shadow-none">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 ${iconClass}`}>
                <FontAwesomeIcon icon={icon} />
            </div>
            <div className="min-w-0">
                <p className="text-[11px] text-slate-500 dark:text-slate-500 uppercase tracking-wide mb-0.5">{label}</p>
                <p className="text-base font-bold text-slate-800 dark:text-slate-100 truncate">{value}</p>
                {sub && <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">{sub}</p>}
            </div>
        </div>
    );
}
