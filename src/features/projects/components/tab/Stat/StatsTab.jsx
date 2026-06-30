import { faChartPie, faCircleCheck, faHourglassHalf, faListCheck, faMoneyBill, faRocket, faSpinner, faUsers, faWallet } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import BudgetBreakdown from "./BudgetBreakdown";
import TimelineBar from "./TimelineBar";
import BigStatCard from "./BigStatCard";

export default function StatsTab({ stats, statsLoading, project }) {
    if (statsLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <FontAwesomeIcon icon={faSpinner} spin className="text-2xl text-blue-500" />
            </div>
        );
    }

    const d = stats || {
        progress: project.progress?.percentage ?? 0,
        stagesCompleted: project.stages?.filter(s => s.status === "completed").length ?? 0,
        stagesTotalCount: project.stages?.length ?? 0,
        teamMembersCount: project.team?.length ?? 0,
        budgetInfo: {
            estimated: project.budget?.estimatedBudget ?? 0,
            approved: project.budget?.approvedBudget ?? 0,
            spent: project.budget?.actualExpense ?? 0,
            remaining: (project.budget?.estimatedBudget ?? 0) - (project.budget?.actualExpense ?? 0),
            percentageUsed: project.budget?.estimatedBudget
                ? ((project.budget.actualExpense / project.budget.estimatedBudget) * 100).toFixed(2)
                : "0.00",
        },
        timeline: {
            startDate: project.startDate,
            endDate: project.endDate,
            daysRemaining: project.endDate
                ? Math.max(0, Math.ceil((new Date(project.endDate) - new Date()) / 86400000))
                : 0,
            status: "on-track",
        },
    };

    const stagesPct = d.stagesTotalCount > 0 ? Math.round((d.stagesCompleted / d.stagesTotalCount) * 100) : 0;
    const budgetPct = parseFloat(d.budgetInfo.percentageUsed);
    const budgetColor = budgetPct >= 90 ? "#ef4444" : budgetPct >= 70 ? "#f59e0b" : "#10b981";

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <BigStatCard label="Tiến độ dự án" value={`${d.progress}%`} sub="Hoàn thành tổng thể" icon={faRocket} iconClass="bg-blue-50 dark:bg-blue-500/15 text-blue-500 dark:text-blue-400" ring={d.progress} ringColor="#3b82f6" />
                <BigStatCard label="Giai đoạn" value={`${d.stagesCompleted} / ${d.stagesTotalCount}`} sub="Đã hoàn thành" icon={faListCheck} iconClass="bg-violet-50 dark:bg-violet-500/15 text-violet-500 dark:text-violet-400" ring={stagesPct} ringColor="#8b5cf6" />
                <BigStatCard label="Thành viên" value={d.teamMembersCount} sub="Trong nhóm dự án" icon={faUsers} iconClass="bg-amber-50 dark:bg-amber-500/15 text-amber-500 dark:text-amber-400" />
                <BigStatCard label="Ngân sách đã dùng" value={`${budgetPct.toFixed(1)}%`} sub={`${d.budgetInfo.spent.toLocaleString("vi-VN")} ₫`} icon={faWallet} iconClass="bg-emerald-50 dark:bg-emerald-500/15 text-emerald-500 dark:text-emerald-400" ring={Math.round(budgetPct)} ringColor={budgetColor} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <TimelineBar
                    startDate={d.timeline.startDate}
                    endDate={d.timeline.endDate}
                    daysRemaining={d.timeline.daysRemaining}
                    status={d.timeline.status}
                />
                <BudgetBreakdown budgetInfo={d.budgetInfo} />
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                        <FontAwesomeIcon icon={faChartPie} className="text-xs text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">Tóm tắt nhanh</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { icon: faHourglassHalf, label: "Còn lại", value: `${d.timeline.daysRemaining} ngày`, cls: "text-amber-500 dark:text-amber-400" },
                        { icon: faCircleCheck, label: "Stages xong", value: `${d.stagesCompleted}/${d.stagesTotalCount}`, cls: "text-violet-500 dark:text-violet-400" },
                        { icon: faUsers, label: "Nhóm", value: `${d.teamMembersCount} người`, cls: "text-blue-500 dark:text-blue-400" },
                        { icon: faMoneyBill, label: "Còn lại ngân sách", value: `${(d.budgetInfo.remaining / 1e9).toFixed(2)} tỷ`, cls: "text-emerald-500 dark:text-emerald-400" },
                    ].map(item => (
                        <div key={item.label} className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-sm shrink-0 ${item.cls}`}>
                                <FontAwesomeIcon icon={item.icon} />
                            </div>
                            <div>
                                <p className="text-[11px] text-slate-400 dark:text-slate-500">{item.label}</p>
                                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}