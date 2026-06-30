import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft, faSpinner, faTriangleExclamation,
    faPlus, faPenToSquare, faFloppyDisk,
    faLayerGroup, faMoneyBillWave,
    faChevronLeft, faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import api from "@/lib/axios";
import SectionCard from "@/features/projects/components/SectionCard";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { FormField, FormInput } from "@/features/projects/components/FormFields";
import Button from "@/components/ui/Button";
import { levelService } from "@/api/levelService";
import CreateLevelModal from "../components/modal/CreateLevelModal";
import EditLevelModal from "../components/modal/EditLevelModal";
import { salaryGroupService } from "@/api/salaryGroupService";

export default function SalaryLevelPage() {
    const { groupCode } = useParams();
    const navigate = useNavigate();

    const [group, setGroup] = useState(null);
    const [levels, setLevels] = useState([]);
    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        totalResults: 0,
    });
    const [loadingGroup, setLoadingGroup] = useState(true);
    const [loadingLevels, setLoadingLevels] = useState(false);
    const [error, setError] = useState("");

    const [showCreate, setShowCreate] = useState(false);
    const [editing, setEditing] = useState(null);

    const fetchGroup = useCallback(async () => {
        setLoadingGroup(true);
        try {
            const res = await salaryGroupService.getByCode(groupCode);
            if (res.success) {
                setGroup(res.data);
            } else {
                throw new Error(res.message ?? "Không tìm thấy nhóm lương");
            }
        } catch (err) {
            setError(err.message || "Không thể tải thông tin nhóm lương.");
        } finally {
            setLoadingGroup(false);
        }
    }, [groupCode]);

    const fetchLevels = useCallback(async (page = 1) => {
        setLoadingLevels(true);
        try {
            const res = await levelService.getByGroup(groupCode, { page });
            if (res.success) {
                const { results = [], page: pg, totalPages, totalResults } = res.data;
                const sorted = [...results].sort((a, b) => a.level - b.level);
                setLevels(sorted);
                setPagination({ page: pg, totalPages, totalResults });
            }
        } catch {
            toast.error("Không thể tải danh sách bậc lương.");
        } finally {
            setLoadingLevels(false);
        }
    }, [groupCode]);

    useEffect(() => { fetchGroup(); }, [fetchGroup]);
    useEffect(() => { fetchLevels(); }, [fetchLevels]);

    const handlePageChange = (newPage) => {
        if (newPage < 1 || newPage > pagination.totalPages) return;
        fetchLevels(newPage);
    };

    if (loadingGroup) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <FontAwesomeIcon icon={faSpinner} spin className="text-3xl text-indigo-500" />
        </div>
    );

    if (error) return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
            <p className="text-sm">{error}</p>
            <button onClick={() => navigate(-1)} className="text-sm text-indigo-500 hover:underline">Quay lại</button>
        </div>
    );

    const scaleCode = group?.scaleCode ?? levels[0]?.scaleCode ?? "";

    return (
        <div className="pb-16 text-slate-800 dark:text-slate-100">

            <div className="flex items-start gap-3 mb-6">
                <button onClick={() => navigate(-1)}
                    className="mt-1 w-9 h-9 shrink-0 flex items-center justify-center rounded-lg
                        border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800
                        text-slate-500 hover:text-slate-700 dark:hover:text-slate-200
                        transition-colors shadow-sm">
                    <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                </button>
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Bậc lương</p>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Nhóm lương {groupCode}
                    </h1>
                </div>
            </div>

            <div className="flex flex-col gap-5">

                <SectionCard title="Thông tin nhóm lương" icon={faLayerGroup}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                        <div>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Mã nhóm</p>
                            <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg inline-block
                                bg-violet-50 dark:bg-violet-500/15
                                text-violet-600 dark:text-violet-400
                                border border-violet-200 dark:border-violet-500/30">
                                {groupCode}
                            </span>
                        </div>

                        <div>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Bảng lương</p>
                            <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg inline-block
                                bg-indigo-50 dark:bg-indigo-500/15
                                text-indigo-600 dark:text-indigo-400
                                border border-indigo-200 dark:border-indigo-500/30">
                                {scaleCode || "—"}
                            </span>
                        </div>

                        <div>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Số bậc</p>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                {pagination.totalResults} bậc
                            </p>
                        </div>
                    </div>
                </SectionCard>

                <SectionCard
                    title={`Bậc lương (${pagination.totalResults})`}
                    icon={faMoneyBillWave}
                    action={
                        <Button onClick={() => setShowCreate(true)} disabled={!group}>
                            <FontAwesomeIcon icon={faPlus} className="text-xs" />
                            Thêm bậc
                        </Button>
                    }
                >
                    {loadingLevels ? (
                        <div className="flex justify-center py-10">
                            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl text-indigo-500" />
                        </div>
                    ) : levels.length === 0 ? (
                        <div className="py-12 flex flex-col items-center gap-3 text-slate-400 dark:text-slate-500">
                            <FontAwesomeIcon icon={faMoneyBillWave} className="text-4xl opacity-30" />
                            <p className="text-sm">Chưa có bậc lương nào</p>
                            <button onClick={() => setShowCreate(true)}
                                className="text-xs text-indigo-500 hover:underline">
                                Thêm bậc lương đầu tiên
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto -mx-5 px-5">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-slate-100 dark:border-slate-800">
                                            {["Bậc", "Hệ số", "Ngày hiệu lực", "Số QĐ", "Trạng thái", "Hành động"].map(h => (
                                                <th key={h} className="pb-3 text-[11px] font-semibold uppercase tracking-wide
                                                    text-slate-400 dark:text-slate-500 whitespace-nowrap pr-5">
                                                    {h}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {levels.map(lv => (
                                            <tr key={lv._id}
                                                className="border-b border-slate-50 dark:border-slate-800/50
                                                    hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">

                                                <td className="py-3.5 pr-5">
                                                    <span className="w-7 h-7 flex items-center justify-center rounded-full
                                                        bg-slate-100 dark:bg-slate-800
                                                        text-slate-600 dark:text-slate-300
                                                        text-xs font-bold">
                                                        {lv.level}
                                                    </span>
                                                </td>

                                                <td className="py-3.5 pr-5">
                                                    <span className="font-mono text-sm font-semibold text-amber-600 dark:text-amber-400">
                                                        x{lv.coefficient}
                                                    </span>
                                                </td>

                                                <td className="py-3.5 pr-5 whitespace-nowrap">
                                                    <span className="text-xs text-slate-500 dark:text-slate-400">
                                                        {lv.effectiveDate
                                                            ? new Date(lv.effectiveDate).toLocaleDateString("vi-VN")
                                                            : "—"}
                                                    </span>
                                                </td>

                                                <td className="py-3.5 pr-5">
                                                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                                                        {lv.decisionRef || "—"}
                                                    </span>
                                                </td>

                                                <td className="py-3.5 pr-5">
                                                    <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full
                                                        ${lv.isActive
                                                            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                                                            : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                                                        }`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${lv.isActive ? "bg-emerald-500" : "bg-slate-400"}`} />
                                                        {lv.isActive ? "Hiệu lực" : "Hết hạn"}
                                                    </span>
                                                </td>

                                                <td className="py-3.5">
                                                    <button
                                                        onClick={() => setEditing(lv)}
                                                        title="Chỉnh sửa"
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg
                                                            border border-slate-200 dark:border-slate-700
                                                            text-slate-500 dark:text-slate-400
                                                            hover:border-indigo-300 hover:text-indigo-500
                                                            dark:hover:border-indigo-600 dark:hover:text-indigo-400
                                                            transition-colors">
                                                        <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {pagination.totalPages > 1 && (
                                <div className="flex items-center justify-between pt-4 mt-2
                                    border-t border-slate-100 dark:border-slate-800">
                                    <p className="text-xs text-slate-400 dark:text-slate-500">
                                        Trang {pagination.page} / {pagination.totalPages}
                                        <span className="ml-1">({pagination.totalResults} bậc)</span>
                                    </p>
                                    <div className="flex gap-1.5">
                                        <button
                                            onClick={() => handlePageChange(pagination.page - 1)}
                                            disabled={pagination.page === 1 || loadingLevels}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg
                                                border border-slate-200 dark:border-slate-700
                                                text-slate-500 dark:text-slate-400
                                                hover:border-indigo-300 hover:text-indigo-500
                                                disabled:opacity-40 disabled:cursor-not-allowed
                                                transition-colors">
                                            <FontAwesomeIcon icon={faChevronLeft} className="text-[10px]" />
                                        </button>
                                        <button
                                            onClick={() => handlePageChange(pagination.page + 1)}
                                            disabled={pagination.page === pagination.totalPages || loadingLevels}
                                            className="w-8 h-8 flex items-center justify-center rounded-lg
                                                border border-slate-200 dark:border-slate-700
                                                text-slate-500 dark:text-slate-400
                                                hover:border-indigo-300 hover:text-indigo-500
                                                disabled:opacity-40 disabled:cursor-not-allowed
                                                transition-colors">
                                            <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </SectionCard>
            </div>

            {showCreate && group && (
                <CreateLevelModal
                    group={group}
                    scaleCode={scaleCode}
                    onClose={() => setShowCreate(false)}
                    onSuccess={() => fetchLevels(pagination.page)}
                />
            )}

            {editing && (
                <EditLevelModal
                    level={editing}
                    onClose={() => setEditing(null)}
                    onSuccess={() => fetchLevels(pagination.page)}
                />
            )}
        </div>
    );
}