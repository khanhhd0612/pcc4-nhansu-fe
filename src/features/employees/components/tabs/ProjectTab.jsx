import { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCalendarDays, faCircleCheck, faCircleXmark,
    faLayerGroup, faLinkSlash, faPlus, faSpinner,
    faUserTie, faMagnifyingGlass, faXmark, faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { employeeService } from "@/api/employeeService";
import { projectService } from "@/api/projectService";
import { formatDate } from "@/utils/format";
import { PROJECT_STATUS, ROLES } from "../../constants/EmployeeDetail";
import Button from "@/components/ui/Button";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm border outline-none transition-all bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20";
const labelCls = "block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5";

function ProjectDropdown({ value, onChange }) {
    const [open, setOpen]         = useState(false);
    const [search, setSearch]     = useState("");
    const [projects, setProjects] = useState([]);
    const [loading, setLoading]   = useState(false);
    const [page, setPage]         = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const ref = useRef(null);

    // Close on outside click
    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const fetchProjects = useCallback(async (q = "", p = 1) => {
        setLoading(true);
        try {
            const params = { page: p, limit: 10 };
            if (q) params.projectName = q;
            const res = await projectService.getAll(params);
            if (res.success) {
                const results = res.data.results ?? [];
                setProjects(prev => p === 1 ? results : [...prev, ...results]);
                setTotalPages(res.data.totalPages ?? 1);
            }
        } catch {
            toast.error("Không thể tải danh sách dự án.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!open) return;
        const t = setTimeout(() => { setPage(1); fetchProjects(search, 1); }, 350);
        return () => clearTimeout(t);
    }, [search, open, fetchProjects]);

    const handleOpen = () => {
        setOpen(true);
        setSearch("");
        setPage(1);
        fetchProjects("", 1);
    };

    const handleLoadMore = () => {
        const next = page + 1;
        setPage(next);
        fetchProjects(search, next);
    };

    const selected = value; // { _id, projectName, projectCode }

    return (
        <div ref={ref} className="relative">
            {/* Trigger */}
            <button type="button" onClick={handleOpen}
                className={`${inputCls} flex items-center justify-between gap-2 cursor-pointer text-left`}>
                <span className={selected ? "text-slate-800 dark:text-slate-100" : "text-slate-400"}>
                    {selected
                        ? <><span className="font-mono text-xs text-indigo-500 mr-1.5">{selected.projectCode}</span>{selected.projectName}</>
                        : "Chọn dự án…"}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                    {selected && (
                        <span onClick={(e) => { e.stopPropagation(); onChange(null); }}
                            className="w-4 h-4 flex items-center justify-center rounded-full
                                bg-slate-200 dark:bg-slate-700 text-slate-500 hover:bg-red-100 hover:text-red-500 transition-colors">
                            <FontAwesomeIcon icon={faXmark} className="text-[9px]" />
                        </span>
                    )}
                    <FontAwesomeIcon icon={faChevronDown}
                        className={`text-slate-400 text-[10px] transition-transform ${open ? "rotate-180" : ""}`} />
                </div>
            </button>

            {/* Dropdown panel */}
            {open && (
                <div className="absolute z-50 mt-1 w-full bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg overflow-hidden">

                    {/* Search */}
                    <div className="p-2 border-b border-slate-100 dark:border-slate-700">
                        <div className="relative">
                            <FontAwesomeIcon icon={faMagnifyingGlass}
                                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none" />
                            <input
                                autoFocus
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Tìm tên dự án…"
                                className="w-full pl-7 pr-3 py-1.5 text-xs rounded-lg border outline-none
                                    bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700
                                    text-slate-700 dark:text-slate-200 placeholder:text-slate-400
                                    focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20" />
                        </div>
                    </div>

                    {/* List */}
                    <div className="max-h-56 overflow-y-auto">
                        {loading && projects.length === 0 ? (
                            <div className="py-8 flex justify-center">
                                <FontAwesomeIcon icon={faSpinner} spin className="text-indigo-500" />
                            </div>
                        ) : projects.length === 0 ? (
                            <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500">
                                Không tìm thấy dự án
                            </div>
                        ) : (
                            <>
                                {projects.map(p => (
                                    <button key={p._id} type="button"
                                        onClick={() => { onChange(p); setOpen(false); }}
                                        className={`w-full flex items-start gap-3 px-3 py-2.5 text-left transition-colors
                                            hover:bg-indigo-50 dark:hover:bg-indigo-900/20
                                            ${selected?._id === p._id ? "bg-indigo-50 dark:bg-indigo-900/20" : ""}`}>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono text-[10px] text-indigo-500 dark:text-indigo-400
                                                    bg-indigo-50 dark:bg-indigo-900/30 px-1.5 py-0.5 rounded shrink-0">
                                                    {p.projectCode}
                                                </span>
                                                {PROJECT_STATUS[p.status] && (
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-medium ${PROJECT_STATUS[p.status].cls}`}>
                                                        {PROJECT_STATUS[p.status].label}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate mt-0.5">
                                                {p.projectName}
                                            </p>
                                            {p.location?.city && (
                                                <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                                                    {p.location.city}
                                                </p>
                                            )}
                                        </div>
                                        {selected?._id === p._id && (
                                            <FontAwesomeIcon icon={faCircleCheck}
                                                className="text-indigo-500 text-sm shrink-0 mt-0.5" />
                                        )}
                                    </button>
                                ))}

                                {page < totalPages && (
                                    <button type="button" onClick={handleLoadMore} disabled={loading}
                                        className="w-full py-2 text-xs text-indigo-500 hover:text-indigo-600
                                            border-t border-slate-100 dark:border-slate-700
                                            hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors disabled:opacity-50">
                                        {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : "Tải thêm…"}
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function ProjectsTab({ empId }) {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading]         = useState(true);
    const [showAssign, setShowAssign]   = useState(false);
    const [assigning, setAssigning]     = useState(false);
    const [assignForm, setAssignForm]   = useState({ project: null, role: "Project Manager" });
    const [unassigning, setUnassigning] = useState(null);

    const load = useCallback(() => {
        setLoading(true);
        employeeService.getProjects(empId)
            .then(r => { if (r.success) setAssignments(r.data ?? []); })
            .catch(() => toast.error("Không thể tải danh sách dự án."))
            .finally(() => setLoading(false));
    }, [empId]);

    useEffect(() => { load(); }, [load]);

    const handleAssign = async () => {
        if (!assignForm.project) { toast.error("Vui lòng chọn dự án."); return; }
        setAssigning(true);
        const toastId = toast.loading("Đang gán dự án…");
        try {
            const res = await employeeService.assignToProject(empId, {
                projectId: assignForm.project._id,
                role: assignForm.role,
            });
            if (res.success) {
                toast.success("Gán dự án thành công!", { id: toastId });
                setShowAssign(false);
                setAssignForm({ project: null, role: "Project Manager" });
                load();
            } else {
                toast.error(res.message ?? "Gán dự án thất bại.", { id: toastId });
            }
        } catch {
            toast.error("Có lỗi xảy ra.", { id: toastId });
        } finally {
            setAssigning(false);
        }
    };

    const handleUnassign = async (projectId) => {
        setUnassigning(projectId);
        const toastId = toast.loading("Đang huỷ gán…");
        try {
            const res = await employeeService.unassignFromProject(empId, projectId);
            if (res.success) {
                toast.success("Đã huỷ gán khỏi dự án.", { id: toastId });
                load();
            } else {
                toast.error(res.message ?? "Thất bại.", { id: toastId });
            }
        } catch {
            toast.error("Có lỗi xảy ra.", { id: toastId });
        } finally {
            setUnassigning(null);
        }
    };

    if (loading) return (
        <div className="flex justify-center py-16">
            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl text-indigo-500" />
        </div>
    );

    return (
        <>
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    {assignments.length} dự án đang tham gia
                </p>
                <Button onClick={() => setShowAssign(true)}>
                    <FontAwesomeIcon icon={faPlus} className="text-[10px]" /> Gán dự án
                </Button>
            </div>

            {assignments.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                    rounded-xl py-16 flex flex-col items-center gap-3 text-slate-400 dark:text-slate-500">
                    <FontAwesomeIcon icon={faLayerGroup} className="text-4xl opacity-30" />
                    <p className="text-sm">Chưa tham gia dự án nào</p>
                </div>
            ) : (
                <div className="flex flex-col gap-3">
                    {assignments.map((a, i) => {
                        const p = a.projectId ?? {};
                        const pid = p.id ?? p._id;
                        const statusInfo = PROJECT_STATUS[p.status];
                        return (
                            <div key={pid ?? i}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                                    rounded-xl px-5 py-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                                            {statusInfo && (
                                                <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium border ${statusInfo.cls}`}>
                                                    {statusInfo.label}
                                                </span>
                                            )}
                                            {a.status === "active" ? (
                                                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400">
                                                    <FontAwesomeIcon icon={faCircleCheck} className="text-[9px]" /> Đang tham gia
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                                                    <FontAwesomeIcon icon={faCircleXmark} className="text-[9px]" /> Đã kết thúc
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                                            {p.projectName ?? "—"}
                                        </p>

                                        <div className="flex flex-wrap gap-4 mt-1.5">
                                            <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                                <FontAwesomeIcon icon={faUserTie} className="text-[10px]" />
                                                Vai trò: <span className="font-medium text-slate-700 dark:text-slate-300 ml-0.5">{a.role ?? "—"}</span>
                                            </span>
                                            <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                                <FontAwesomeIcon icon={faCalendarDays} className="text-[10px]" />
                                                Tham gia: {formatDate(a.assignedDate)}
                                            </span>
                                            {a.unassignedDate && (
                                                <span className="text-xs text-slate-400 dark:text-slate-500">
                                                    Kết thúc: {formatDate(a.unassignedDate)}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 shrink-0">
                                        <div className="text-right hidden sm:block">
                                            <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Thời gian dự án</p>
                                            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                                {formatDate(p.startDate)} – {formatDate(p.endDate)}
                                            </p>
                                            {p.daysRemaining != null && (
                                                <p className={`text-xs mt-0.5 font-semibold ${p.daysRemaining <= 30 ? "text-red-500 dark:text-red-400" : "text-slate-400 dark:text-slate-500"}`}>
                                                    Còn {p.daysRemaining} ngày
                                                </p>
                                            )}
                                        </div>

                                        {a.status === "active" && (
                                            <button
                                                onClick={() => handleUnassign(pid)}
                                                disabled={unassigning === pid}
                                                title="Huỷ gán khỏi dự án"
                                                className="w-8 h-8 flex items-center justify-center rounded-lg
                                                    border border-red-200 dark:border-red-800
                                                    text-red-500 dark:text-red-400
                                                    hover:bg-red-50 dark:hover:bg-red-900/20
                                                    disabled:opacity-50 transition-colors">
                                                {unassigning === pid
                                                    ? <FontAwesomeIcon icon={faSpinner} spin className="text-xs" />
                                                    : <FontAwesomeIcon icon={faLinkSlash} className="text-xs" />}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {showAssign && (
                <ModalOverlay title="Gán vào dự án" onClose={() => setShowAssign(false)}>
                    <div className="flex flex-col gap-3 mb-4">
                        <div>
                            <label className={labelCls}>Dự án <span className="text-red-500">*</span></label>
                            <ProjectDropdown
                                value={assignForm.project}
                                onChange={p => setAssignForm(f => ({ ...f, project: p }))}
                            />
                        </div>
                        <div>
                            <label className={labelCls}>Vai trò</label>
                            <select className={inputCls + " cursor-pointer"}
                                value={assignForm.role}
                                onChange={e => setAssignForm(f => ({ ...f, role: e.target.value }))}>
                                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setShowAssign(false)}>Huỷ</Button>
                        <Button onClick={handleAssign} disabled={assigning}>
                            {assigning && <FontAwesomeIcon icon={faSpinner} spin />} Gán
                        </Button>
                    </div>
                </ModalOverlay>
            )}
        </>
    );
}