import { faWallet } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function BudgetBreakdown({ budgetInfo }) {
    const { estimated, approved, spent, remaining, percentageUsed } = budgetInfo;
    const pctUsed = parseFloat(percentageUsed);
    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                        <FontAwesomeIcon icon={faWallet} className="text-xs text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Chi tiết ngân sách</h3>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">VND</span>
            </div>
            <div className="flex h-4 rounded-full overflow-hidden mb-4 bg-slate-100 dark:bg-slate-800">
                <div className="bg-blue-500 rounded-l-full transition-all duration-700" style={{ width: `${pctUsed}%` }} />
                <div className="bg-emerald-400 flex-1 rounded-r-full" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                    { label: "Đã chi", pct: pctUsed, color: "bg-blue-500", text: "text-blue-600 dark:text-blue-400" },
                    { label: "Còn lại", pct: 100 - pctUsed, color: "bg-emerald-400", text: "text-emerald-600 dark:text-emerald-400" },
                ].map(b => (
                    <div key={b.label} className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${b.color}`} />
                        <div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">{b.label}</p>
                            <p className={`text-sm font-bold ${b.text}`}>{b.pct.toFixed(1)}%</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                {[
                    { label: "Dự kiến", value: estimated, color: "text-slate-700 dark:text-slate-200" },
                    { label: "Được duyệt", value: approved, color: "text-slate-700 dark:text-slate-200" },
                    { label: "Đã chi", value: spent, color: "text-blue-600 dark:text-blue-400" },
                    { label: "Còn lại", value: remaining, color: "text-emerald-600 dark:text-emerald-400" },
                ].map(r => (
                    <div key={r.label} className="flex justify-between items-center">
                        <span className="text-xs text-slate-500 dark:text-slate-400">{r.label}</span>
                        <span className={`text-xs font-semibold font-mono ${r.color}`}>
                            {r.value.toLocaleString("vi-VN")} ₫
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}