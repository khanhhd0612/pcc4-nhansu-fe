export default function ProgressBar({ percentage = 0 }) {
    const pct = Math.min(100, Math.max(0, percentage ?? 0));
    const color = pct < 30 ? "bg-red-500" : pct < 70 ? "bg-amber-500" : "bg-emerald-500";
    return (
        <div>
            <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs text-slate-500 dark:text-slate-400">Tiến độ</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}