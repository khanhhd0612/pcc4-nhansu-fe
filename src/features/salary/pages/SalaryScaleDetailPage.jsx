import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft, faSpinner, faTriangleExclamation,
    faPlus, faPenToSquare, faToggleOn, faToggleOff,
    faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import SectionCard from "@/features/projects/components/SectionCard";
import Button from "@/components/ui/Button";
import { salaryScaleService } from "@/api/salaryScaleService";
import { salaryGroupService } from "@/api/salaryGroupService";
import CreateGroupModal from "../components/modal/CreateGroupModal";
import EditGroupModal from "../components/modal/EditGroupModal";

export default function SalaryScaleDetailPage() {
    const { code } = useParams();
    const navigate = useNavigate();

    const [scale, setScale] = useState(null);
    const [groups, setGroups] = useState([]);
    const [loadingScale, setLoadingScale] = useState(true);
    const [loadingGroups, setLoadingGroups] = useState(false);
    const [error, setError] = useState("");

    const [showCreate, setShowCreate] = useState(false);
    const [editing, setEditing] = useState(null); // group object
    const [togglingId, setTogglingId] = useState(null);

    const fetchScale = useCallback(async () => {
        setLoadingScale(true);
        try {
            const res = await salaryScaleService.getById(code);
            if (res.success) {
                setScale(res.data);
            } else {
                throw new Error(res.message ?? "Không tìm thấy bảng lương");
            }
        } catch (err) {
            setError(err.message || "Không thể tải thông tin bảng lương.");
        } finally {
            setLoadingScale(false);
        }
    }, [code]);

    const fetchGroups = useCallback(async (scaleCode) => {
        if (!scaleCode) return;
        setLoadingGroups(true);
        try {
            const res = await salaryGroupService.getByScale(scaleCode);
            if (res.success) {
                setGroups(res.data.results ?? []);
            }
        } catch {
            toast.error("Không thể tải danh sách nhóm lương.");
        } finally {
            setLoadingGroups(false);
        }
    }, []);

    useEffect(() => { fetchScale(); }, [fetchScale]);
    useEffect(() => { if (scale?.code) fetchGroups(scale.code); }, [scale, fetchGroups]);

    const handleToggle = async (group) => {
        setTogglingId(group._id);
        const toastId = toast.loading(group.isActive ? "Đang tắt…" : "Đang bật…");
        try {
            const res = await (
                !group.isActive
                    ? salaryGroupService.active(group._id)
                    : salaryGroupService.deactivate(group._id)
            );
            if (res.success) {
                toast.success(group.isActive ? "Đã tắt nhóm lương." : "Đã bật nhóm lương.", { id: toastId });
                fetchGroups(scale.code);
            } else {
                toast.error(res.message ?? "Thất bại.", { id: toastId });
            }
        } catch {
            toast.error("Có lỗi xảy ra.", { id: toastId });
        } finally {
            setTogglingId(null);
        }
    };

    if (loadingScale) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <FontAwesomeIcon icon={faSpinner} spin className="text-3xl text-indigo-500" />
        </div>
    );

    if (error || !scale) return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
            <p className="text-sm">{error || "Không tìm thấy bảng lương."}</p>
            <button onClick={() => navigate(-1)} className="text-sm text-indigo-500 hover:underline">Quay lại</button>
        </div>
    );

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
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Chi tiết bảng lương</p>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {scale.name}
                    </h1>
                </div>
            </div>

            <div className="flex flex-col gap-5">

                <SectionCard title="Thông tin bảng lương" icon={faLayerGroup}>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="flex flex-col gap-1">
                            <p className="text-xs text-slate-400 dark:text-slate-500">Mã bảng lương</p>
                            <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg w-fit
                                bg-indigo-50 dark:bg-indigo-500/15
                                text-indigo-600 dark:text-indigo-400
                                border border-indigo-200 dark:border-indigo-500/30">
                                {scale.code}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1 col-span-2">
                            <p className="text-xs text-slate-400 dark:text-slate-500">Tên bảng lương</p>
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{scale.name}</p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <p className="text-xs text-slate-400 dark:text-slate-500">Trạng thái</p>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border w-fit
                                ${scale.isActive
                                    ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30"
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                                }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${scale.isActive ? "bg-emerald-500" : "bg-slate-400"}`} />
                                {scale.isActive ? "Đang áp dụng" : "Tạm dừng"}
                            </span>
                        </div>

                        {scale.description && (
                            <div className="flex flex-col gap-1 col-span-full">
                                <p className="text-xs text-slate-400 dark:text-slate-500">Mô tả</p>
                                <p className="text-sm text-slate-600 dark:text-slate-300">{scale.description}</p>
                            </div>
                        )}

                        <div className="flex flex-col gap-1">
                            <p className="text-xs text-slate-400 dark:text-slate-500">Ngày tạo</p>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                                {new Date(scale.createdAt).toLocaleDateString("vi-VN")}
                            </p>
                        </div>
                    </div>
                </SectionCard>

                <SectionCard
                    title={`Nhóm lương (${groups.length})`}
                    icon={faLayerGroup}
                    action={
                        <Button onClick={() => setShowCreate(true)}>
                            <FontAwesomeIcon icon={faPlus} className="text-xs" />
                            Thêm nhóm
                        </Button>
                    }
                >
                    {loadingGroups ? (
                        <div className="flex justify-center py-10">
                            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl text-indigo-500" />
                        </div>
                    ) : groups.length === 0 ? (
                        <div className="py-12 flex flex-col items-center gap-3 text-slate-400 dark:text-slate-500">
                            <FontAwesomeIcon icon={faLayerGroup} className="text-4xl opacity-30" />
                            <p className="text-sm">Chưa có nhóm lương nào</p>
                            <button onClick={() => setShowCreate(true)}
                                className="text-xs text-indigo-500 hover:underline">
                                Thêm nhóm lương đầu tiên
                            </button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto -mx-5 px-5">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-slate-800">
                                        {["Mã nhóm", "Bảng lương", "Trạng thái", "Hành động"].map(h => (
                                            <th key={h} className="pb-3 text-[11px] font-semibold uppercase tracking-wide
                                                text-slate-400 dark:text-slate-500 whitespace-nowrap pr-6">
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {groups.map(group => (
                                        <tr key={group.id}
                                            className="border-b border-slate-50 dark:border-slate-800/50
                                                hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">

                                            <td className="py-3.5 pr-6">
                                                <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg
                                                    bg-violet-50 dark:bg-violet-500/15
                                                    text-violet-600 dark:text-violet-400
                                                    border border-violet-200 dark:border-violet-500/30">
                                                    {group.code}
                                                </span>
                                            </td>

                                            <td className="py-3.5 pr-6">
                                                <span className="font-mono text-xs text-indigo-500 dark:text-indigo-400
                                                    bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded">
                                                    {scale.code}
                                                </span>
                                            </td>

                                            <td className="py-3.5 pr-6">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border
                                                    ${group.isActive !== false
                                                        ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30"
                                                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                                                    }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full
                                                        ${group.isActive !== false ? "bg-emerald-500" : "bg-slate-400"}`} />
                                                    {group.isActive !== false ? "Đang dùng" : "Tạm dừng"}
                                                </span>
                                            </td>

                                            <td className="py-3.5">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => setEditing(group)}
                                                        title="Chỉnh sửa mã"
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg
                                                            border border-slate-200 dark:border-slate-700
                                                            text-slate-500 dark:text-slate-400
                                                            hover:border-indigo-300 hover:text-indigo-500
                                                            dark:hover:border-indigo-600 dark:hover:text-indigo-400
                                                            transition-colors">
                                                        <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
                                                    </button>

                                                    <button
                                                        onClick={() => handleToggle(group)}
                                                        disabled={togglingId === group._id}
                                                        title={group.isActive !== false ? "Tắt nhóm lương" : "Bật nhóm lương"}
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg
                                                            border border-slate-200 dark:border-slate-700
                                                            text-slate-500 dark:text-slate-400
                                                            hover:border-amber-300 hover:text-amber-500
                                                            dark:hover:border-amber-600 dark:hover:text-amber-400
                                                            disabled:opacity-50 disabled:cursor-not-allowed
                                                            transition-colors">
                                                        {togglingId === group._id
                                                            ? <FontAwesomeIcon icon={faSpinner} spin className="text-xs" />
                                                            : <FontAwesomeIcon
                                                                icon={group.isActive !== false ? faToggleOn : faToggleOff}
                                                                className={`text-base ${group.isActive !== false ? "text-emerald-500" : "text-slate-400"}`} />
                                                        }
                                                    </button>
                                                    <Link to={`/salary-groups/${group.code}/salary-levels`}>Chi tiết</Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </SectionCard>
            </div>

            {showCreate && (
                <CreateGroupModal
                    scale={scale}
                    onClose={() => setShowCreate(false)}
                    onSuccess={() => fetchGroups(scale.code)}
                />
            )}

            {editing && (
                <EditGroupModal
                    group={editing}
                    scale={scale}
                    onClose={() => setEditing(null)}
                    onSuccess={() => fetchGroups(scale.code)}
                />
            )}
        </div>
    );
}