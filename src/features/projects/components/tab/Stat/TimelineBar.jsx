import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function TimelineBar({ startDate, endDate, daysRemaining, status }) {
    const total = Math.max(1, (new Date(endDate) - new Date(startDate)) / 86400000);
    const elapsed = total - daysRemaining;
    const pct = Math.round((elapsed / total) * 100);
    const cfg = {
        "on-track": { label: "Đúng tiến độ", color: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" },
        "at-risk": { label: "Có rủi ro", color: "text-amber-600 dark:text-amber-400", bar: "bg-amber-400" },
        "delayed": { label: "Trễ tiến độ", color: "text-red-600 dark:text-red-400", bar: "bg-red-500" },
        "completed": { label: "Hoàn thành", color: "text-blue-600 dark:text-blue-400", bar: "bg-blue-500" },
    };
    const s = cfg[status] || cfg["on-track"];
    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                        <FontAwesomeIcon icon={faCalendarDays} className="text-xs text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Tiến trình thời gian</h3>
                </div>
                <span className={`text-xs font-semibold ${s.color}`}>{s.label}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500 mb-2">
                <span>{new Date(startDate).toLocaleDateString("vi-VN")}</span>
                <span>{new Date(endDate).toLocaleDateString("vi-VN")}</span>
            </div>
            <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
                <div className={`h-full rounded-full ${s.bar} transition-all duration-700`} style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-500">
                <span>Đã qua: <strong className="text-slate-600 dark:text-slate-300">{Math.round(elapsed)} ngày</strong></span>
                <span>Còn lại: <strong className="text-slate-600 dark:text-slate-300">{daysRemaining} ngày</strong></span>
                <span>Tổng: <strong className="text-slate-600 dark:text-slate-300">{Math.round(total)} ngày</strong></span>
            </div>
        </div>
    );
}