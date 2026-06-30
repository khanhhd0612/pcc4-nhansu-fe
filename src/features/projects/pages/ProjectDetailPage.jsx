import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft, faSpinner, faTriangleExclamation,
    faCalendarDays, faClock, faChartBar,
    faPenToSquare, faTrash, faLayerGroup,
    faUsersGear, faFlag, faBullseye,
    faCoins, faReceipt, faChartPie,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUiStore } from "@/store/uiStore";
import { useProjectDetail } from "../hooks/useProjectDetail";
import { projectService } from "@/api/projectService";
import { formatCurrency, formatDate } from "@/utils/format";
import StatusBadge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProgressBar from "../components/ProgressBar";
import { StatCardSmall } from "../components/StatCard";
import OverviewTab from "../components/tab/Overview/OverviewTab";
import StagesTab from "../components/tab/Stages/StagesTab";
import TeamTab from "../components/tab/Team/TeamTab";
import StatsTab from "../components/tab/Stat/StatsTab";
import AddStageModal from "../components/modal/AddStageModal";
import EditStageModal from "../components/modal/EditStageModal";
import AddTeamModal from "../components/modal/AddTeamModal";
import UpdateProgressModal from "../components/modal/UpdateProgressModal";
import UpdateExpenseModal from "../components/modal/UpdateExpenseModal";
import UpdateStatusModal from "../components/modal/UpdateStatusModal";
import DeleteProjectModal from "../components/modal/DeleteProjectModal";

export default function ProjectDetailPage() {
    const { project, isLoading, error, goBack, refetch } = useProjectDetail();
    const navigate = useNavigate();
    const dark = useUiStore((s) => s.isDark);

    const [activeTab, setActiveTab] = useState("overview");
    const [modal, setModal] = useState(null);
    const [editStage, setEditStage] = useState(null);
    const [stats, setStats] = useState(null);
    const [statsLoading, setStatsLoading] = useState(false);

    useEffect(() => {
        if (activeTab !== "stats" || !project?.id) return;

        let isMounted = true;
        setStatsLoading(true);

        const fetchStats = async () => {
            try {
                const res = await projectService.getProjectStats(project.id);

                if (isMounted && res?.success) {
                    setStats(res.data);
                }
            } catch (err) {
                if (!isMounted || activeTab !== "stats") return;

                toast.error(
                    err?.response?.data?.message ||
                    "Không thể tải thống kê dự án"
                );
            } finally {
                if (isMounted) {
                    setStatsLoading(false);
                }
            }
        };

        fetchStats();

        return () => {
            isMounted = false;
        };
    }, [activeTab, project?.id]);


    if (isLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <FontAwesomeIcon icon={faSpinner} spin className="text-3xl text-blue-500" />
            </div>
        );
    }

    if (error || !project) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
                <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
                <p className="text-sm">{error || "Không tìm thấy dự án."}</p>
                <Button onClick={goBack} className="text-sm text-blue-500 hover:underline">Quay lại</Button>
            </div>
        );
    }

    const daysLeft = project.endDate ? Math.ceil((new Date(project.endDate) - new Date()) / 86400000) : null;

    const budgetUsedPct = project.budget?.estimatedBudget ? Math.round((project.budget.actualExpense / project.budget.estimatedBudget) * 100) : 0;

    const tabs = [
        { key: "overview", label: "Tổng quan", icon: faChartBar },
        { key: "stages", label: "Giai đoạn", icon: faLayerGroup, count: project.stages?.length },
        { key: "team", label: "Nhóm dự án", icon: faUsersGear, count: project.team?.length },
        { key: "stats", label: "Thống kê", icon: faChartPie },
    ];

    const openEditStage = (index, stage) => {
        setEditStage({ index, stage });
        setModal("editStage");
    };

    const handleCompleteStage = async (index) => {
        const toastId = toast.loading("Đang hoàn thành giai đoạn…");
        try {
            await projectService.completeStage(project.id, index);
            toast.success("Hoàn thành giai đoạn thành công!", { id: toastId });
            refetch();
        } catch (err) {
            toast.error(
                err?.response?.data?.message || "Không thể hoàn thành giai đoạn.",
                { id: toastId }
            );
        }
    };

    const handleDeleteStage = async (index) => {
        const toastId = toast.loading("Đang xoá giai đoạn…");
        try {
            await projectService.removeStage(project.id, index);
            toast.success("Đã xoá giai đoạn.", { id: toastId });
            refetch();
        } catch (err) {
            toast.error(
                err?.response?.data?.message || "Không thể xoá giai đoạn.",
                { id: toastId }
            );
        }
    };

    const handleRemoveTeam = async (employeeId) => {
        const toastId = toast.loading("Đang xoá thành viên…");
        try {
            await projectService.removeTeamMember(project.id, employeeId);
            toast.success("Đã xoá thành viên khỏi dự án.", { id: toastId });
            refetch();
        } catch (err) {
            toast.error(
                err?.response?.data?.message || "Không thể xoá thành viên.",
                { id: toastId }
            );
        }
    };

    return (
        <div className="pb-20 text-slate-800 dark:text-slate-100">

            <div className="flex items-start justify-between gap-4 mb-7">
                <div className="flex items-start gap-3">
                    <Button
                        onClick={goBack}
                        className="mt-1 w-9 h-9 shrink-0 flex items-center justify-center rounded-lg
                            border border-slate-200 dark:border-slate-700
                            bg-white dark:bg-slate-800
                            text-slate-500 dark:text-slate-400
                            hover:border-slate-300 dark:hover:border-slate-600
                            hover:text-slate-700 dark:hover:text-slate-200
                            transition-colors shadow-sm dark:shadow-none"
                    >
                        <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                    </Button>
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400
                                bg-blue-50 dark:bg-blue-400/10
                                border border-blue-200 dark:border-blue-400/20
                                px-2 py-0.5 rounded">
                                {project.projectCode}
                            </span>
                            <StatusBadge status={project.status} />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            {project.projectName}
                        </h1>
                        {project.description && (
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-xl">
                                {project.description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex gap-2 shrink-0 flex-wrap justify-end">
                    <Button onClick={() => setModal("updateStatus")} variant="outLine">
                        <FontAwesomeIcon icon={faFlag} className="text-[10px]" /> Trạng thái
                    </Button>
                    <Button onClick={() => navigate(`/projects/${project.id}/edit`)} variant="outLine">
                        <FontAwesomeIcon icon={faPenToSquare} className="text-[10px]" /> Chỉnh sửa
                    </Button>
                    <Button onClick={() => setModal("deleteProject")} variant="red">
                        <FontAwesomeIcon icon={faTrash} className="text-[10px]" /> Xóa
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <StatCardSmall
                    title="Ngân sách dự kiến"
                    value={formatCurrency(project.budget?.estimatedBudget)}
                    sub={project.budget?.currency}
                    icon={faBullseye}
                    iconClass="bg-blue-50 dark:bg-blue-500/15 text-blue-500 dark:text-blue-400"
                />
                <StatCardSmall
                    title="Chi phí thực tế"
                    value={formatCurrency(project.budget?.actualExpense)}
                    sub={`${budgetUsedPct}% đã sử dụng`}
                    icon={faReceipt}
                    iconClass="bg-emerald-50 dark:bg-emerald-500/15 text-emerald-500 dark:text-emerald-400"
                />
                <StatCardSmall
                    title="Thời gian còn lại"
                    value={daysLeft != null ? (daysLeft > 0 ? `${daysLeft} ngày` : "Đã hết hạn") : "—"}
                    sub={daysLeft != null && daysLeft > 0 ? `Đến ${formatDate(project.endDate)}` : ""}
                    icon={faCalendarDays}
                    iconClass={daysLeft != null && daysLeft <= 30
                        ? "bg-red-50 dark:bg-red-500/15 text-red-500 dark:text-red-400"
                        : "bg-amber-50 dark:bg-amber-500/15 text-amber-500 dark:text-amber-400"}
                />
                <StatCardSmall
                    title="Thời lượng dự kiến"
                    value={project.estimatedDuration ? `${project.estimatedDuration} tháng` : "—"}
                    sub={`${formatDate(project.startDate)} – ${formatDate(project.endDate)}`}
                    icon={faClock}
                    iconClass="bg-violet-50 dark:bg-violet-500/15 text-violet-500 dark:text-violet-400"
                />
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                rounded-xl px-5 py-4 mb-5 flex items-center gap-5 shadow-sm dark:shadow-none">
                <div className="flex-1">
                    <ProgressBar percentage={project.progress?.percentage} />
                    {project.progress?.lastUpdated && (
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">
                            Cập nhật: {formatDate(project.progress.lastUpdated)}
                        </p>
                    )}
                </div>
                <div className="flex gap-2 shrink-0">
                    <Button onClick={() => setModal("updateProgress")} size="sm" variant="blue">
                        <FontAwesomeIcon icon={faChartBar} className="text-[10px]" /> Tiến độ
                    </Button>
                    <Button onClick={() => setModal("updateExpense")} variant="green">
                        <FontAwesomeIcon icon={faCoins} className="text-[10px]" /> Chi phí
                    </Button>
                </div>
            </div>

            <div className="flex gap-1 border-b border-slate-200 dark:border-slate-800 mb-5">
                {tabs.map((t) => (
                    <button
                        key={t.key}
                        onClick={() => setActiveTab(t.key)}
                        className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium border-b-2 -mb-px transition-colors
                            ${activeTab === t.key
                                ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                            }`}
                    >
                        <FontAwesomeIcon icon={t.icon} className="text-[11px]" />
                        {t.label}
                        {t.count != null && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px] leading-none">
                                {t.count}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {activeTab === "overview" && (
                <OverviewTab project={project} dark={dark} budgetUsedPct={budgetUsedPct} />
            )}
            {activeTab === "stages" && (
                <StagesTab
                    project={project}
                    onAdd={() => setModal("addStage")}
                    onEdit={openEditStage}
                    onComplete={handleCompleteStage}
                    onDelete={handleDeleteStage}
                />
            )}
            {activeTab === "team" && (
                <TeamTab
                    project={project}
                    onAdd={() => setModal("addTeam")}
                    onRemove={handleRemoveTeam}
                />
            )}
            {activeTab === "stats" && (
                <StatsTab stats={stats} statsLoading={statsLoading} project={project} />
            )}

            {modal === "addStage" && (
                <AddStageModal
                    projectId={project.id}
                    onClose={() => setModal(null)}
                    onSuccess={refetch}
                />
            )}
            {modal === "editStage" && editStage && (
                <EditStageModal
                    projectId={project.id}
                    stageIndex={editStage.index}
                    stage={editStage.stage}
                    onClose={() => { setModal(null); setEditStage(null); }}
                    onSuccess={refetch}
                />
            )}
            {modal === "addTeam" && (
                <AddTeamModal
                    projectId={project.id}
                    onClose={() => setModal(null)}
                    onSuccess={refetch}
                />
            )}
            {modal === "updateProgress" && (
                <UpdateProgressModal
                    projectId={project.id}
                    currentValue={project.progress?.percentage}
                    onClose={() => setModal(null)}
                    onSuccess={refetch}
                />
            )}
            {modal === "updateExpense" && (
                <UpdateExpenseModal
                    projectId={project.id}
                    currency={project.budget?.currency}
                    currentValue={project.budget?.actualExpense}
                    onClose={() => setModal(null)}
                    onSuccess={refetch}
                />
            )}
            {modal === "updateStatus" && (
                <UpdateStatusModal
                    projectId={project.id}
                    currentStatus={project.status}
                    onClose={() => setModal(null)}
                    onSuccess={refetch}
                />
            )}
            {modal === "deleteProject" && (
                <DeleteProjectModal
                    projectId={project.id}
                    projectName={project.projectName}
                    onClose={() => setModal(null)}
                />
            )}
        </div>
    );
}