import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCircleInfo, faClock,
    faUsersGear, faLocationDot,
    faSpinner,
    faTriangleExclamation, faFloppyDisk,
    faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { projectService } from "@/api/projectService";
import SectionCard from "../components/SectionCard";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/Badge";
import { LocationVietnam } from "../components/LocationVietnam";
import { EmployeeDropdown } from "../components/EmployeeDropdown";

const inputCls = [
    "w-full px-3.5 py-2.5 rounded-lg text-sm border outline-none transition-all",
    "bg-white border-slate-300 text-slate-800 placeholder:text-slate-400",
    "focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20",
    "dark:bg-slate-800/60 dark:border-slate-700 dark:text-slate-100 dark:placeholder:text-slate-500",
    "dark:focus:border-blue-500 dark:focus:ring-blue-500/40",
].join(" ");

const labelCls = "block text-xs font-medium mb-1.5 text-slate-500 dark:text-slate-400";

function Grid({ children }) {
    return <div className="grid grid-cols-2 gap-4">{children}</div>;
}

export default function UpdateProjectPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [project, setProject] = useState(null);

    const [form, setForm] = useState({
        projectName: "",
        description: "",
        estimatedDuration: "",
        location: {
            address: "",
            district: "",
            city: "",
            provinceCode: "",
            districtCode: "",
            coordinates: { lat: "", lng: "" },
        },
        client: { name: "", contactPerson: "", phone: "", email: "" },
        startDate: "",
        endDate: "",
        budget: { estimatedBudget: "", approvedBudget: "", currency: "VND" },
    });

    useEffect(() => {
        if (!id) return;
        setLoading(true);

        const loadingToast = toast.loading("Đang tải dữ liệu dự án…");

        projectService.getByProjectId(id)
            .then((res) => {
                if (!res?.success) {
                    toast.error("Không tìm thấy dự án.", { id: loadingToast });
                    return;
                }
                const p = res.data;
                setProject(p);
                setForm({
                    projectName: p.projectName ?? "",
                    description: p.description ?? "",
                    estimatedDuration: p.estimatedDuration ?? "",
                    location: {
                        address: p.location?.address ?? "",
                        district: p.location?.district ?? "",
                        city: p.location?.city ?? "",
                        provinceCode: "",
                        districtCode: "",
                        coordinates: {
                            lat: p.location?.coordinates?.lat ?? "",
                            lng: p.location?.coordinates?.lng ?? "",
                        },
                    },
                    client: {
                        name: p.client?.name ?? "",
                        contactPerson: p.client?.contactPerson ?? "",
                        phone: p.client?.phone ?? "",
                        email: p.client?.email ?? "",
                    },
                    startDate: p.startDate ? p.startDate.slice(0, 10) : "",
                    endDate: p.endDate ? p.endDate.slice(0, 10) : "",
                    budget: {
                        estimatedBudget: p.budget?.estimatedBudget ?? "",
                        approvedBudget: p.budget?.approvedBudget ?? "",
                        currency: p.budget?.currency ?? "VND",
                    },
                });
                toast.success("Đã tải dữ liệu dự án.", { id: loadingToast });
            })
            .catch(() => {
                toast.error("Có lỗi khi tải dự án. Vui lòng thử lại.", { id: loadingToast });
            })
            .finally(() => setLoading(false));
    }, [id]);

    const set = (path, val) => {
        const keys = path.split(".");
        setForm((prev) => {
            const next = structuredClone(prev);
            let cur = next;
            for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]];
            cur[keys[keys.length - 1]] = val;
            return next;
        });
    };

    const handleFieldChange = (name, value) => set(name, value);

    const handleSave = async () => {
        setSaving(true);

        const savingToast = toast.loading("Đang lưu thay đổi…");

        try {
            const payload = {
                projectName: form.projectName,
                description: form.description,
                estimatedDuration: Number(form.estimatedDuration),
                location: {
                    address: form.location.address || undefined,
                    district: form.location.district || undefined,
                    city: form.location.city || undefined,
                    coordinates: {
                        lat: form.location.coordinates.lat ? Number(form.location.coordinates.lat) : undefined,
                        lng: form.location.coordinates.lng ? Number(form.location.coordinates.lng) : undefined,
                    },
                },
                client: form.client,
                startDate: form.startDate,
                endDate: form.endDate,
                budget: {
                    estimatedBudget: Number(form.budget.estimatedBudget),
                    approvedBudget: Number(form.budget.approvedBudget),
                    currency: form.budget.currency,
                },
            };

            await projectService.update(id, payload);
            toast.success("Cập nhật dự án thành công!", { id: savingToast });
            navigate(`/projects/${id}`);
        } catch (err) {
            toast.error(
                err?.response?.data?.message || "Có lỗi khi lưu. Vui lòng thử lại.",
                { id: savingToast }
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <FontAwesomeIcon icon={faSpinner} spin className="text-3xl text-blue-500" />
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
                <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
                <p className="text-sm">Không tìm thấy dự án.</p>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen text-slate-900 dark:text-slate-100">
            <div className="flex-1 flex flex-col">

                <div className="flex items-start justify-between gap-4 mb-7">
                    <div className="flex items-start gap-3">
                        <Button
                            onClick={() => navigate(`/projects/${id}`)}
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
                                Cập nhật dự án: {project.projectName}
                            </h1>
                        </div>
                    </div>

                    <div className="flex gap-2 shrink-0 flex-wrap justify-end items-center">
                        <Button variant="outLine" onClick={handleSave} disabled={saving}>
                            {saving
                                ? <FontAwesomeIcon icon={faSpinner} spin />
                                : <FontAwesomeIcon icon={faFloppyDisk} className="text-xs" />
                            }
                            Lưu thay đổi
                        </Button>
                    </div>
                </div>

                <main className="flex-1 py-7 space-y-5 max-w-3xl">

                    <SectionCard icon={faCircleInfo} title="Thông tin cơ bản">
                        <Grid>
                            <div className="col-span-2">
                                <label className={labelCls}>Tên dự án</label>
                                <input
                                    className={inputCls}
                                    value={form.projectName}
                                    onChange={(e) => set("projectName", e.target.value)}
                                    placeholder="Tên dự án"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className={labelCls}>Mô tả</label>
                                <textarea
                                    className={`${inputCls} resize-none`}
                                    rows={4}
                                    value={form.description}
                                    onChange={(e) => set("description", e.target.value)}
                                    placeholder="Mô tả dự án..."
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Thời lượng dự kiến (tháng)</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        min="1"
                                        className={inputCls}
                                        value={form.estimatedDuration}
                                        onChange={(e) => set("estimatedDuration", e.target.value)}
                                        placeholder="18"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                                        tháng
                                    </span>
                                </div>
                            </div>
                        </Grid>
                    </SectionCard>

                    <SectionCard icon={faLocationDot} title="Địa điểm">
                        <LocationVietnam
                            values={form.location}
                            onChange={handleFieldChange}
                        />
                    </SectionCard>

                    <SectionCard icon={faUsersGear} title="Thông tin khách hàng">
                        <Grid>
                            <div>
                                <label className={labelCls}>Tên công ty / tổ chức</label>
                                <input
                                    className={inputCls}
                                    value={form.client.name}
                                    onChange={(e) => set("client.name", e.target.value)}
                                    placeholder="Tên tổ chức khách hàng"
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Người liên hệ</label>
                                <input
                                    className={inputCls}
                                    value={form.client.contactPerson}
                                    onChange={(e) => set("client.contactPerson", e.target.value)}
                                    placeholder="Họ và tên"
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Số điện thoại</label>
                                <input
                                    className={inputCls}
                                    value={form.client.phone}
                                    onChange={(e) => set("client.phone", e.target.value)}
                                    placeholder="0901234567"
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Email</label>
                                <input
                                    type="email"
                                    className={inputCls}
                                    value={form.client.email}
                                    onChange={(e) => set("client.email", e.target.value)}
                                    placeholder="email@company.com"
                                />
                            </div>
                        </Grid>
                    </SectionCard>

                    <SectionCard icon={faClock} title="Thời gian & Ngân sách">
                        <Grid>
                            <div>
                                <label className={labelCls}>Ngày bắt đầu</label>
                                <input
                                    type="date"
                                    className={inputCls}
                                    value={form.startDate}
                                    onChange={(e) => set("startDate", e.target.value)}
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Ngày kết thúc dự kiến</label>
                                <input
                                    type="date"
                                    className={inputCls}
                                    value={form.endDate}
                                    onChange={(e) => set("endDate", e.target.value)}
                                    min={form.startDate}
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Đơn vị tiền tệ</label>
                                <select
                                    className={inputCls}
                                    value={form.budget.currency}
                                    onChange={(e) => set("budget.currency", e.target.value)}
                                >
                                    <option value="VND">VND – Việt Nam Đồng</option>
                                    <option value="USD">USD – Đô la Mỹ</option>
                                    <option value="EUR">EUR – Euro</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelCls}>Ngân sách dự kiến</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">₫</span>
                                    <input
                                        type="number"
                                        min="0"
                                        className={`${inputCls} pl-7`}
                                        value={form.budget.estimatedBudget}
                                        onChange={(e) => set("budget.estimatedBudget", e.target.value)}
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className={labelCls}>Ngân sách được duyệt</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">₫</span>
                                    <input
                                        type="number"
                                        min="0"
                                        className={`${inputCls} pl-7`}
                                        value={form.budget.approvedBudget}
                                        onChange={(e) => set("budget.approvedBudget", e.target.value)}
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                        </Grid>
                    </SectionCard>

                </main>
            </div>
        </div>
    );
}