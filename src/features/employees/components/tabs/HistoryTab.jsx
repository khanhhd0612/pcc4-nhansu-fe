import { formatDate } from "@/utils/format";
import { faClockRotateLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function HistoryTab({ emp }) {
    const history = emp.workHistory ?? [];

    if (history.length === 0) return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
            rounded-xl py-16 flex flex-col items-center gap-3 text-slate-400 dark:text-slate-500">
            <FontAwesomeIcon icon={faClockRotateLeft} className="text-4xl opacity-30" />
            <p className="text-sm">Chưa có lịch sử công tác</p>
        </div>
    );

    return (
        <div className="relative pl-2">
            <div className="absolute left-5.75 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="flex flex-col gap-4">
                {history.map((h, i) => (
                    <div key={i} className="relative flex gap-4 pl-10">
                        <div className="absolute left-0 w-10 flex items-start justify-center pt-1.5">
                            <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 border-2 border-indigo-400 dark:border-indigo-500" />
                        </div>
                        <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3">
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{h.position ?? "—"}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{h.department ?? "—"}</p>
                            <p className="text-xs text-indigo-500 dark:text-indigo-400 mt-1.5 font-medium">
                                {formatDate(h.from)} – {h.to ? formatDate(h.to) : "Hiện tại"}
                            </p>
                            {h.note && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 italic">{h.note}</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}