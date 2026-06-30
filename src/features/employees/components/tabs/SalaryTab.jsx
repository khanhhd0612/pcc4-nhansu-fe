import { salaryHistoryService } from "@/api/salaryHistoryService";
import { salaryScaleService } from "@/api/salaryScaleService";
import { formatCurrency, formatDate, roundNumber } from "@/utils/format";
import {
    faBriefcase, faCalendarDays, faLayerGroup, faMoneyBillWave,
    faPenToSquare, faSpinner, faStar, faHistory, faArrowUp, faArrowDown, faMinus
} from "@fortawesome/free-solid-svg-icons";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PAY_FREQ, TYPE_LABEL } from "../../constants/EmployeeDetail";
import InfoRow from "@/features/projects/components/InfoRow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import Button from "@/components/ui/Button";
import SectionCard from "@/features/projects/components/SectionCard";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm border outline-none transition-all bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20";
const labelCls = "block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5";

function getTotalSalary(data) {
    if (!data) return 0;
    const basic = data.salaryBasic ?? 0;
    const allowance = data.allowance ?? 0;
    return basic + allowance;
}

const CHANGE_TYPE_LABEL = {
    initial: 'Xếp lương ban đầu',
    promotion: 'Nâng bậc định kỳ',
    adjustment: 'Điều chỉnh',
    min_wage_update: 'Cập nhật lương tối thiểu vùng',
    correction: 'Sửa sai'
};

function SalaryDiffBadge({ before, after }) {
    const diff = getTotalSalary(after) - getTotalSalary(before);

    if (diff === 0) return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-500">
            <FontAwesomeIcon icon={faMinus} className="text-[9px]" /> Không đổi
        </span>
    );

    if (diff > 0) return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600">
            <FontAwesomeIcon icon={faArrowUp} className="text-[9px]" /> +{formatCurrency(diff)}
        </span>
    );

    return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">
            <FontAwesomeIcon icon={faArrowDown} className="text-[9px]" /> {formatCurrency(diff)}
        </span>
    );
}

function SalaryCascadeSelect({ form, setForm }) {
    const [scales, setScales] = useState([]);
    const [groups, setGroups] = useState([]);
    const [levels, setLevels] = useState([]);
    const [loadingGroups, setLoadingGroups] = useState(false);
    const [loadingLevels, setLoadingLevels] = useState(false);

    useEffect(() => {
        salaryScaleService.getDropdown()
            .then(r => setScales(r.data ?? []))
            .catch(() => toast.error('Không thể tải bảng lương'));
    }, []);

    const onScaleChange = (e) => {
        const scaleCode = e.target.value;
        setForm(f => ({ ...f, scaleCode, groupCode: '', salaryLevelId: '', preview: null }));
        setGroups([]); setLevels([]);
        if (!scaleCode) return;
        setLoadingGroups(true);
        salaryScaleService.getGroupDropdown(scaleCode)
            .then(r => setGroups(r.data ?? []))
            .catch(() => toast.error('Không thể tải nhóm lương'))
            .finally(() => setLoadingGroups(false));
    };

    const onGroupChange = (e) => {
        const groupCode = e.target.value;
        setForm(f => ({ ...f, groupCode, salaryLevelId: '', preview: null }));
        setLevels([]);
        if (!groupCode) return;
        setLoadingLevels(true);
        salaryScaleService.getLevelDropdown(groupCode)
            .then(r => setLevels(r.data ?? []))
            .catch(() => toast.error('Không thể tải bậc lương'))
            .finally(() => setLoadingLevels(false));
    };

    const onLevelChange = (e) => {
        const levelId = e.target.value;
        const selected = levels.find(l => l._id === levelId);
        setForm(f => ({
            ...f,
            salaryLevelId: levelId,
            preview: selected ?? null
        }));
    };

    return (
        <div className="flex flex-col gap-3">
            <div>
                <label className={labelCls}>Bảng lương <span className="text-red-400">*</span></label>
                <select className={inputCls} value={form.scaleCode ?? ''} onChange={onScaleChange}>
                    <option value="">-- Chọn bảng --</option>
                    {scales.map(s => (
                        <option key={s._id} value={s.code}>{s.code} - {s.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label className={labelCls}>Nhóm lương <span className="text-red-400">*</span></label>
                <select
                    className={inputCls}
                    value={form.groupCode ?? ''}
                    onChange={onGroupChange}
                    disabled={!form.scaleCode || loadingGroups}
                >
                    <option value="">
                        {loadingGroups ? 'Đang tải…' : '-- Chọn nhóm --'}
                    </option>
                    {groups.map(g => (
                        <option key={g._id} value={g.code}>{g.code} — {g.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label className={labelCls}>Bậc lương <span className="text-red-400">*</span></label>
                <select
                    className={inputCls}
                    value={form.salaryLevelId ?? ''}
                    onChange={onLevelChange}
                    disabled={!form.groupCode || loadingLevels}
                >
                    <option value="">
                        {loadingLevels ? 'Đang tải…' : '-- Chọn bậc --'}
                    </option>
                    {levels.map(l => (
                        <option key={l.id} value={l.id}>
                            Bậc {l.level}/{l.maxLevel} — Hệ số {l.coefficient} — {formatCurrency(l.salaryAmount)}
                        </option>
                    ))}
                </select>
            </div>

            {form.preview && (
                <div className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-3">
                    <p className="text-xs text-indigo-500 mb-1">Mức lương sau khi cập nhật</p>
                    <p className="text-lg font-bold text-indigo-700 dark:text-indigo-300">
                        {formatCurrency(form.preview.salaryAmount + (Number(form.allowance) || 0))}
                    </p>
                    <p className="text-xs text-indigo-400 mt-0.5">
                        {formatCurrency(form.preview.salaryAmount)} + {formatCurrency(Number(form.allowance) || 0)} phụ cấp
                    </p>
                </div>
            )}
        </div>
    );
}

export function SalaryTab({ empId, emp }) {
    const [current, setCurrent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({});
    const [saving, setSaving] = useState(false);
    const [history, setHistory] = useState([]);

    const loadCurrent = useCallback(() => {
        setLoading(true);
        salaryHistoryService.getCurrentByEmployee(empId)
            .then(r => { if (r.success) setCurrent(r.data); })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [empId]);

    const loadHistory = useCallback(() => {
        salaryHistoryService.getByEmployee(empId)
            .then(r => { if (r.success) setHistory(r.data.results ?? r.data ?? []); })
            .catch(() => toast.error('Không thể tải lịch sử lương.'));
    }, [empId]);

    useEffect(() => { loadCurrent(); }, [loadCurrent]);
    useEffect(() => { loadHistory(); }, [loadHistory]);

    const openEdit = () => {
        setForm({
            scaleCode: current?.after?.scaleCode ?? '',
            groupCode: current?.after?.groupCode ?? '',
            salaryLevelId: current?.after?.salaryLevelId ?? '',
            allowance: current?.after?.allowance ?? 0,
            paymentFrequency: current?.after?.paymentFrequency ?? 'monthly',
            wageRegion: current?.after?.wageRegion ?? 1,
            effectiveDate: new Date().toISOString().slice(0, 10),
            decisionRef: '',
            note: '',
            preview: null
        });
        setEditing(true);
    };

    const handleSave = async () => {
        if (!form.salaryLevelId) {
            toast.error('Vui lòng chọn bậc lương');
            return;
        }
        setSaving(true);
        const toastId = toast.loading('Đang cập nhật lương…');
        try {
            const isFirst = !current;
            const res = isFirst
                ? await salaryHistoryService.createInitial({
                    employeeId: empId,
                    wageRegion: Number(form.wageRegion),
                    effectiveDate: form.effectiveDate,
                    salaryLevelId: form.salaryLevelId,
                    allowance: Number(form.allowance) || 0,
                    paymentFrequency: form.paymentFrequency,
                    decisionRef: form.decisionRef,
                    note: form.note
                })
                : await salaryHistoryService.promote(empId, {
                    wageRegion: Number(form.wageRegion),
                    effectiveDate: form.effectiveDate,
                    salaryLevelId: form.salaryLevelId,
                    allowance: Number(form.allowance) || 0,
                    paymentFrequency: form.paymentFrequency,
                    decisionRef: form.decisionRef,
                    note: form.note
                });

            if (res.success) {
                toast.success('Cập nhật lương thành công!', { id: toastId });
                setEditing(false);
                loadCurrent();
                loadHistory();
            } else {
                toast.error(res.message ?? 'Cập nhật thất bại.', { id: toastId });
            }
        } catch (err) {
            toast.error(err?.response?.data?.message ?? 'Có lỗi xảy ra.', { id: toastId });
        } finally {
            setSaving(false);
        }
    };

    const s = current?.after ?? {};
    const coef = s.coefficient ?? s.salaryCoefficient ?? 1;

    if (loading) return (
        <div className="flex justify-center py-16">
            <FontAwesomeIcon icon={faSpinner} spin className="text-2xl text-indigo-500" />
        </div>
    );

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <SectionCard
                    title="Thông tin lương"
                    icon={faMoneyBillWave}
                    accent="emerald"
                    action={
                        <Button onClick={openEdit}>
                            <FontAwesomeIcon icon={faPenToSquare} className="text-[10px]" /> Chỉnh sửa
                        </Button>
                    }
                >
                    {!current ? (
                        <p className="text-sm text-slate-400 py-4 text-center">Chưa có thông tin lương</p>
                    ) : (
                        <>
                            <InfoRow icon={faMoneyBillWave} label="Lương tối thiểu vùng" value={formatCurrency(s.minWageRegion)} />
                            <InfoRow icon={faStar} label="Bậc lương" value={s.salaryGrade} />
                            <InfoRow icon={faStar} label="Hệ số lương" value={`${coef}`} />
                            <InfoRow icon={faLayerGroup} label="Nhóm lương" value={s.groupCode} />
                            <InfoRow icon={faLayerGroup} label="Bảng lương" value={s.scaleName} />
                            <InfoRow icon={faCalendarDays} label="Chu kỳ trả lương" value={PAY_FREQ[s.paymentFrequency] ?? s.paymentFrequency} />
                            <InfoRow icon={faCalendarDays} label="Hiệu lực từ" value={formatDate(current.effectiveDate)} />
                            <InfoRow icon={faMoneyBillWave} label="Phụ cấp" value={formatCurrency(s.allowance)} />
                            <InfoRow icon={faMoneyBillWave} label="Tổng lương" value={formatCurrency(s.allowance + s.salaryBasic)} />
                            <InfoRow icon={faMoneyBillWave} label="Lương đóng BHXH" value={formatCurrency(roundNumber(s.allowance + s.salaryBasic))} />
                        </>
                    )}
                </SectionCard>

                <div className="flex flex-col gap-5">
                    <SectionCard title="Hợp đồng lao động" icon={faBriefcase}>
                        <div className="py-3 border-b border-slate-100 dark:border-slate-800">
                            {TYPE_LABEL[emp.employmentType] ? (
                                <span className={`inline-flex px-3 py-1.5 rounded-full text-sm font-medium border ${TYPE_LABEL[emp.employmentType].cls}`}>
                                    {TYPE_LABEL[emp.employmentType].label}
                                </span>
                            ) : <span className="text-sm text-slate-400">—</span>}
                        </div>
                        <InfoRow icon={faCalendarDays} label="Ngày vào làm" value={formatDate(emp.hireDate)} />
                        {emp.leaveDate && (
                            <InfoRow icon={faCalendarDays} label="Ngày nghỉ việc" value={formatDate(emp.leaveDate)} />
                        )}
                    </SectionCard>
                </div>
            </div>

            {history.length > 0 && (
                <div className="mt-5">
                    <SectionCard title="Lịch sử thay đổi lương" icon={faHistory}>
                        {history.map((record, idx) => (
                            <div key={idx} className="relative pl-6 py-4">
                                <div className="absolute left-0 top-5 w-3 h-3 rounded-full bg-indigo-500" />
                                {idx < history.length - 1 && (
                                    <div className="absolute left-1.25 top-8 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700" />
                                )}

                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs text-slate-400">
                                        {formatDate(record.effectiveDate ?? record.reviewDate)}
                                    </span>
                                    {record.changeType && (
                                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500">
                                            {CHANGE_TYPE_LABEL[record.changeType] ?? record.changeType}
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        {formatCurrency(getTotalSalary(record.before))}
                                    </span>
                                    <span className="text-slate-400">→</span>
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                        {formatCurrency(getTotalSalary(record.after))}
                                    </span>
                                    <SalaryDiffBadge before={record.before} after={record.after} />
                                </div>

                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap gap-3">
                                    <span>Bậc <b>{record.after?.salaryGrade ?? '—'}</b></span>
                                    <span>Nhóm <b>{record.after?.groupCode ?? '—'}</b></span>
                                    <span>Hệ số <b>×{record.after?.coefficient ?? record.after?.salaryCoefficient ?? 1}</b></span>
                                    {record.after?.allowance > 0 && (
                                        <span>Phụ cấp <b>{formatCurrency(record.after.allowance)}</b></span>
                                    )}
                                    {record.after?.minWageRegion > 0 && (
                                        <span>Lương TT vùng {record.after?.wageRegion} <b>{formatCurrency(record.after.minWageRegion)}</b></span>
                                    )}
                                </div>

                                {record.decisionRef && (
                                    <div className="text-xs text-slate-400 mt-1">
                                        QĐ: {record.decisionRef}
                                    </div>
                                )}

                                {record.note && (
                                    <div className="text-xs italic text-slate-400 mt-1">
                                        "{record.note}"
                                    </div>
                                )}

                                {record.reviewedBy && (
                                    <div className="text-xs text-slate-400 mt-1">
                                        bởi {record.reviewedBy?.fullName ?? record.reviewedBy?.email ?? '—'}
                                    </div>
                                )}
                            </div>
                        ))}
                    </SectionCard>
                </div>
            )}

            {editing && (
                <ModalOverlay title="Cập nhật thông tin lương" onClose={() => setEditing(false)}>
                    <div className="flex flex-col gap-4 mb-4">

                        <SalaryCascadeSelect form={form} setForm={setForm} />

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className={labelCls}>Phụ cấp (VND)</label>
                                <input
                                    type="number"
                                    className={inputCls}
                                    value={form.allowance}
                                    onChange={e => setForm(f => ({ ...f, allowance: e.target.value }))}
                                />
                            </div>
                            <div>
                                <label className={labelCls}>Vùng lương</label>
                                <select
                                    className={inputCls}
                                    value={form.wageRegion}
                                    onChange={e => setForm(f => ({ ...f, wageRegion: e.target.value }))}
                                >
                                    <option value={1}>Vùng I</option>
                                    <option value={2}>Vùng II</option>
                                    <option value={3}>Vùng III</option>
                                    <option value={4}>Vùng IV</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className={labelCls}>Chu kỳ trả lương</label>
                                <select
                                    className={inputCls + ' cursor-pointer'}
                                    value={form.paymentFrequency}
                                    onChange={e => setForm(f => ({ ...f, paymentFrequency: e.target.value }))}
                                >
                                    <option value="monthly">Hàng tháng</option>
                                    <option value="weekly">Hàng tuần</option>
                                    <option value="daily">Hàng ngày</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelCls}>Ngày hiệu lực</label>
                                <input
                                    type="date"
                                    className={inputCls}
                                    value={form.effectiveDate}
                                    onChange={e => setForm(f => ({ ...f, effectiveDate: e.target.value }))}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelCls}>Số quyết định</label>
                            <input
                                className={inputCls}
                                placeholder="VD: 123/QĐ-XLĐ4-TH"
                                value={form.decisionRef}
                                onChange={e => setForm(f => ({ ...f, decisionRef: e.target.value }))}
                            />
                        </div>

                        <div>
                            <label className={labelCls}>Ghi chú</label>
                            <textarea
                                rows={3}
                                className={inputCls}
                                placeholder="VD: Nâng bậc định kỳ năm 2026…"
                                value={form.note}
                                onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setEditing(false)}>Huỷ</Button>
                        <Button onClick={handleSave} disabled={saving}>
                            {saving && <FontAwesomeIcon icon={faSpinner} spin />}
                            {current ? 'Nâng bậc' : 'Xếp lương'}
                        </Button>
                    </div>
                </ModalOverlay>
            )}
        </>
    );
}