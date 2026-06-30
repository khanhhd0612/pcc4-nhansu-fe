import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft, faSpinner, faTriangleExclamation,faUser,faMoneyBillWave, faLayerGroup,
    faCircleCheck, faCircleXmark, faPenToSquare, faTrash,faClockRotateLeft,faFlag,
} from "@fortawesome/free-solid-svg-icons";

import toast from "react-hot-toast";
import { employeeService } from "@/api/employeeService";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { SalaryTab } from "../components/tabs/SalaryTab";
import PersonalTab from "../components/tabs/PersonalTab";
import { formatDate } from "@/utils/format";
import Button from "@/components/ui/Button";
import HistoryTab from "../components/tabs/HistoryTab";
import { TYPE_LABEL } from "../constants/EmployeeDetail";
import ProjectsTab from "../components/tabs/ProjectTab";

function getInitials(name = "") {
    return name.split(" ").slice(-2).map(w => w[0]).join("").toUpperCase();
}

const GRADIENTS = [
    "from-blue-400 to-blue-600",
    "from-violet-400 to-violet-600",
    "from-emerald-400 to-emerald-600",
    "from-amber-400 to-amber-600",
    "from-rose-400 to-rose-600",
    "from-cyan-400 to-cyan-600",
];

function avatarGradient(id = "") {
    const n = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    return GRADIENTS[n % GRADIENTS.length];
}

function getDeptName(dept) {
    if (!dept) return "—";
    if (typeof dept === "object") return dept.departmentName ?? dept.name ?? "—";
    return "—";
}



const STATUS_OPTIONS = [
    { value: "active", label: "Đang làm việc" },
    { value: "on_leave", label: "Đang nghỉ phép" },
    { value: "inactive", label: "Tạm ngưng" },
    { value: "terminated", label: "Đã nghỉ việc" },
];

const inputCls = "w-full px-3 py-2 rounded-lg text-sm border outline-none transition-all bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20";
const labelCls = "block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5";

export default function EmployeeDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [emp, setEmp] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState("personal");

    const [showStatus, setShowStatus] = useState(false);
    const [newStatus, setNewStatus] = useState("");
    const [savingStatus, setSavingStatus] = useState(false);

    const [showDelete, setShowDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const loadEmp = useCallback(() => {
        if (!id) return;
        setLoading(true);
        setError("");
        employeeService.getById(id)
            .then(r => {
                if (r.success) { setEmp(r.data); setNewStatus(r.data.status); }
                else throw new Error(r.message ?? "Lỗi không xác định");
            })
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => { loadEmp(); }, [loadEmp]);

    const handleUpdateStatus = async () => {
        setSavingStatus(true);
        const toastId = toast.loading("Đang cập nhật trạng thái…");
        try {
            const res = await employeeService.updateStatus(id, newStatus);
            if (res.success) {
                toast.success("Cập nhật trạng thái thành công!", { id: toastId });
                setShowStatus(false);
                loadEmp();
            } else {
                toast.error(res.message ?? "Thất bại.", { id: toastId });
            }
        } catch {
            toast.error("Có lỗi xảy ra.", { id: toastId });
        } finally {
            setSavingStatus(false);
        }
    };

    const handleDelete = async () => {
        setDeleting(true);
        const toastId = toast.loading("Đang xoá nhân viên…");
        try {
            const res = await employeeService.delete(id);
            if (res.success) {
                toast.success("Đã xoá nhân viên.", { id: toastId });
                navigate("/employees");
            } else {
                toast.error(res.message ?? "Xoá thất bại.", { id: toastId });
                setDeleting(false);
            }
        } catch {
            toast.error("Có lỗi xảy ra.", { id: toastId });
            setDeleting(false);
        }
    };

    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <FontAwesomeIcon icon={faSpinner} spin className="text-3xl text-indigo-500" />
        </div>
    );

    if (error || !emp) return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
            <p className="text-sm">{error || "Không tìm thấy nhân viên."}</p>
            <button onClick={() => navigate(-1)} className="text-sm text-indigo-500 hover:underline">Quay lại</button>
        </div>
    );

    const tabs = [
        { key: "personal", label: "Thông tin cá nhân", icon: faUser },
        { key: "salary", label: "Lương & Phúc lợi", icon: faMoneyBillWave },
        { key: "projects", label: "Dự án tham gia", icon: faLayerGroup, count: emp.projectAssignments?.length },
        { key: "history", label: "Lịch sử công tác", icon: faClockRotateLeft, count: emp.workHistory?.length || null },
    ];

    const currentStatusLabel = STATUS_OPTIONS.find(s => s.value === emp.status)?.label ?? emp.status;

    return (
        <div className="pb-20 text-slate-800 dark:text-slate-100">

            <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-3">
                    <button onClick={() => navigate(-1)}
                        className="mt-1 w-9 h-9 shrink-0 flex items-center justify-center rounded-lg
                            border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800
                            text-slate-500 dark:text-slate-400
                            hover:border-slate-300 dark:hover:border-slate-600
                            hover:text-slate-700 dark:hover:text-slate-200
                            transition-colors shadow-sm">
                        <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Hồ sơ nhân viên</p>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{emp.fullName}</h1>
                    </div>
                </div>

                <div className="flex gap-2 flex-wrap justify-end">
                    <Button onClick={() => { setNewStatus(emp.status); setShowStatus(true); }}>
                        <FontAwesomeIcon icon={faFlag} className="text-[10px]" /> Trạng thái
                    </Button>
                    <Button onClick={() => navigate(`/employees/${id}/edit`)}>
                        <FontAwesomeIcon icon={faPenToSquare} className="text-[10px]" /> Chỉnh sửa
                    </Button>
                    <Button onClick={() => setShowDelete(true)} variant="red">
                        <FontAwesomeIcon icon={faTrash} className="text-[10px]" /> Xoá
                    </Button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                rounded-xl p-5 mb-5 flex items-center gap-5">

                {emp.profileImage ? (
                    <img src={emp.profileImage} alt={emp.fullName}
                        className="w-16 h-16 rounded-full object-cover shrink-0 ring-2 ring-slate-200 dark:ring-slate-700"
                        onError={e => { e.target.style.display = "none"; }} />
                ) : (
                    <div className={`w-16 h-16 rounded-full shrink-0 flex items-center justify-center text-white text-xl font-bold bg-linear-to-br ${avatarGradient(emp.id ?? "")}`}>
                        {getInitials(emp.fullName)}
                    </div>
                )}

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400
                            bg-blue-50 dark:bg-blue-400/10 border border-blue-200 dark:border-blue-400/20
                            px-2 py-0.5 rounded">
                            {emp.employeeCode}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border
                            ${emp.status === "active"
                                ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30"
                                : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600"}`}>
                            <FontAwesomeIcon icon={emp.status === "active" ? faCircleCheck : faCircleXmark} className="text-[9px]" />
                            {currentStatusLabel}
                        </span>
                        {TYPE_LABEL[emp.employmentType] && (
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium border ${TYPE_LABEL[emp.employmentType].cls}`}>
                                {TYPE_LABEL[emp.employmentType].label}
                            </span>
                        )}
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate">{emp.fullName}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                        {emp.position}
                        {getDeptName(emp.department) !== "—" ? ` · ${getDeptName(emp.department)}` : ""}
                    </p>
                </div>

                <div className="hidden sm:flex gap-6 shrink-0 border-l border-slate-100 dark:border-slate-800 pl-6">
                    {[
                        { label: "Vào làm", value: formatDate(emp.hireDate) },
                        { label: "Dự án", value: `${emp.projectAssignments?.length ?? 0}` },
                    ].map(s => (
                        <div key={s.label} className="text-center">
                            <p className="text-xs text-slate-400 dark:text-slate-500">{s.label}</p>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5 whitespace-nowrap">{s.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex gap-1 border-b border-slate-200 dark:border-slate-800 mb-5">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setActiveTab(t.key)}
                        className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium border-b-2 -mb-px transition-colors
                            ${activeTab === t.key
                                ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`}>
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

            {activeTab === "personal" && <PersonalTab emp={emp} />}
            {activeTab === "salary" && <SalaryTab empId={id} emp={emp} />}
            {activeTab === "projects" && <ProjectsTab empId={id} />}
            {activeTab === "history" && <HistoryTab emp={emp} />}

            {showStatus && (
                <ModalOverlay title="Cập nhật trạng thái nhân viên" onClose={() => setShowStatus(false)}>
                    <div className="mb-4">
                        <label className={labelCls}>Trạng thái mới</label>
                        <select className={inputCls + " cursor-pointer"} value={newStatus}
                            onChange={e => setNewStatus(e.target.value)}>
                            {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setShowStatus(false)}>Huỷ</Button>
                        <Button onClick={handleUpdateStatus} disabled={savingStatus} variant="indigo">
                            {savingStatus && <FontAwesomeIcon icon={faSpinner} spin />} Lưu
                        </Button>
                    </div>
                </ModalOverlay>
            )}

            {showDelete && (
                <ModalOverlay title="Xác nhận xoá nhân viên" onClose={() => setShowDelete(false)}>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                        Bạn có chắc muốn xoá nhân viên{" "}
                        <span className="font-semibold text-slate-800 dark:text-white">{emp.fullName}</span>?
                        Hành động này không thể hoàn tác.
                    </p>
                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setShowDelete(false)}>Huỷ</Button>
                        <Button onClick={handleDelete} disabled={deleting} variant="red">
                            {deleting
                                ? <FontAwesomeIcon icon={faSpinner} spin />
                                : <FontAwesomeIcon icon={faTrash} className="text-[10px]" />}
                            Xoá nhân viên
                        </Button>
                    </div>
                </ModalOverlay>
            )}
        </div>
    );
}