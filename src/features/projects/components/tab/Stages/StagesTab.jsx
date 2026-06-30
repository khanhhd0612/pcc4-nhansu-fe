import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCalendarDays, faChartBar, faPenToSquare,
    faTrash, faPlus, faLayerGroup, faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import { formatDate } from "@/utils/format";
import Button from "@/components/ui/Button";
import SectionCard from "../../SectionCard";

const STAGE_STATUS = {
    pending: { label: "Chờ", color: "text-slate-500 dark:text-slate-400", bar: "bg-slate-400" },
    in_progress: { label: "Đang làm", color: "text-blue-600 dark:text-blue-400", bar: "bg-blue-500" },
    completed: { label: "Xong", color: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" },
    cancelled: { label: "Đã hủy", color: "text-red-600 dark:text-red-400", bar: "bg-red-500" },
};

export default function StagesTab({ project, onAdd, onEdit, onComplete, onDelete }) {
    return (
        <SectionCard
            title="Các giai đoạn dự án"
            icon={faLayerGroup}
            action={
                <Button onClick={onAdd} variant="blue">
                    <FontAwesomeIcon icon={faPlus} className="text-[10px]" /> Thêm giai đoạn
                </Button>
            }
        >
            {(!project.stages || project.stages.length === 0) ? (
                <p className="text-center text-sm text-slate-400 dark:text-slate-500 py-8">Chưa có giai đoạn nào.</p>
            ) : (
                <div className="space-y-3">
                    {project.stages.map((stage, idx) => {
                        const ss = STAGE_STATUS[stage.status] || STAGE_STATUS.pending;
                        return (
                            <div key={stage._id} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                            {idx + 1}
                                        </span>
                                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{stage.stageName}</span>
                                        <span className={`flex items-center gap-1 text-xs ${ss.color}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${ss.bar}`} />
                                            {ss.label}
                                        </span>
                                    </div>
                                    <div className="flex gap-1.5">
                                        {stage.status !== "completed" && (
                                            <button
                                                onClick={() => onComplete(idx)}
                                                className="w-7 h-7 rounded-lg border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 flex items-center justify-center text-xs transition-colors"
                                                title="Hoàn thành"
                                            >
                                                <FontAwesomeIcon icon={faCheckCircle} />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => onEdit(idx, stage)}
                                            className="w-7 h-7 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-500 flex items-center justify-center text-xs transition-colors"
                                        >
                                            <FontAwesomeIcon icon={faPenToSquare} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(idx)}
                                            className="w-7 h-7 rounded-lg border border-red-100 dark:border-red-500/20 text-red-400 dark:text-red-400/60 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-500/40 flex items-center justify-center text-xs transition-colors"
                                        >
                                            <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                    </div>
                                </div>
                                <div className="flex gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                                    <span className="flex items-center gap-1.5">
                                        <FontAwesomeIcon icon={faCalendarDays} className="text-[10px]" />
                                        {formatDate(stage.startDate)} – {formatDate(stage.endDate)}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <FontAwesomeIcon icon={faChartBar} className="text-[10px]" />
                                        {stage.progress}%
                                    </span>
                                </div>
                                <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${ss.bar}`} style={{ width: `${stage.progress}%` }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </SectionCard>
    );
}