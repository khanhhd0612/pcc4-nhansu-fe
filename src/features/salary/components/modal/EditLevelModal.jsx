import { levelService } from "@/api/levelService";
import Button from "@/components/ui/Button";
import { FormField, FormInput } from "@/features/projects/components/FormFields";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { faFloppyDisk, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import toast from "react-hot-toast";

export default function EditLevelModal({ level, onClose, onSuccess }) {
    const [form, setForm] = useState({
        coefficient: String(level.coefficient ?? ""),
        effectiveDate: level.effectiveDate ? level.effectiveDate.slice(0, 10) : "",
        decisionRef: level.decisionRef ?? "",
    });
    const [submitting, setSubmitting] = useState(false);

    const set = (name, val) => setForm(f => ({ ...f, [name]: val }));

    const handleSubmit = async () => {
        if (!form.coefficient) {
            toast.error("Vui lòng điền hệ số lương.");
            return;
        }

        const toastId = toast.loading("Đang cập nhật…");
        setSubmitting(true);
        try {
            const res = await levelService.update(level._id, {
                coefficient: Number(form.coefficient),
                ...(form.effectiveDate && { effectiveDate: form.effectiveDate }),
                ...(form.decisionRef && { decisionRef: form.decisionRef }),
            });
            if (res.success) {
                toast.success("Cập nhật thành công!", { id: toastId });
                onSuccess();
                onClose();
            } else {
                toast.error(res.message ?? "Cập nhật thất bại.", { id: toastId });
            }
        } catch (err) {
            toast.error(err?.response?.data?.message ?? "Có lỗi xảy ra.", { id: toastId });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <ModalOverlay title={`Chỉnh sửa bậc ${level.level} — nhóm ${level.groupCode}`} onClose={onClose}>
            <div className="flex flex-col gap-4 mb-5">
                <div className="grid grid-cols-3 gap-3 px-3 py-2.5 rounded-lg
                    bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    {[
                        { label: "Nhóm", value: level.groupCode, color: "text-violet-600 dark:text-violet-400" },
                        { label: "Bảng", value: level.scaleCode, color: "text-indigo-600 dark:text-indigo-400" },
                        { label: "Bậc", value: level.level, color: "text-slate-700 dark:text-slate-200" },
                    ].map(({ label, value, color }) => (
                        <div key={label} className="text-center">
                            <p className="text-[10px] text-slate-400 mb-0.5">{label}</p>
                            <p className={`font-mono text-sm font-bold ${color}`}>{value}</p>
                        </div>
                    ))}
                </div>

                <FormField label="Hệ số lương" required>
                    <FormInput name="coefficient" type="number" step="0.01" min="0"
                        value={form.coefficient} onChange={set} placeholder="VD: 1.35" />
                </FormField>

                <div className="grid grid-cols-2 gap-3">
                    <FormField label="Ngày hiệu lực">
                        <FormInput name="effectiveDate" type="date"
                            value={form.effectiveDate} onChange={set} />
                    </FormField>
                    <FormField label="Số quyết định">
                        <FormInput name="decisionRef"
                            value={form.decisionRef} onChange={set}
                            placeholder="VD: 468/QD-XLD4-TH" />
                    </FormField>
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Button onClick={onClose}>Huỷ</Button>
                <Button onClick={handleSubmit} disabled={submitting}>
                    {submitting
                        ? <FontAwesomeIcon icon={faSpinner} spin />
                        : <FontAwesomeIcon icon={faFloppyDisk} className="text-xs" />
                    }
                    Lưu thay đổi
                </Button>
            </div>
        </ModalOverlay>
    );
}