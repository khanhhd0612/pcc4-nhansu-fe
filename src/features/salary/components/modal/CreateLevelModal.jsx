import { levelService } from "@/api/levelService";
import Button from "@/components/ui/Button";
import { FormField, FormInput } from "@/features/projects/components/FormFields";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { faFloppyDisk, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CreateLevelModal({ group, scaleCode, onClose, onSuccess }) {
    const [form, setForm] = useState({
        level: "",
        coefficient: "",
        effectiveDate: "2000-02-20",
        decisionRef: "",
    });
    const [submitting, setSubmitting] = useState(false);

    const set = (name, val) => setForm(f => ({ ...f, [name]: val }));

    const handleSubmit = async () => {
        if (!form.level || !form.coefficient) {
            toast.error("Vui lòng điền đầy đủ bậc, hệ số và mức lương.");
            return;
        }

        const toastId = toast.loading("Đang tạo bậc lương…");
        setSubmitting(true);
        try {
            const res = await levelService.create({
                group: group.id,
                groupCode: group.code,
                scaleCode: scaleCode,
                level: Number(form.level),
                coefficient: Number(form.coefficient),
                ...(form.effectiveDate && { effectiveDate: form.effectiveDate }),
                ...(form.decisionRef && { decisionRef: form.decisionRef }),
            });
            if (res.success) {
                toast.success("Tạo bậc lương thành công!", { id: toastId });
                onSuccess();
                onClose();
            } else {
                toast.error(res.message ?? "Tạo thất bại.", { id: toastId });
            }
        } catch (err) {
            toast.error(err?.response?.data?.message ?? "Có lỗi xảy ra.", { id: toastId });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <ModalOverlay title="Thêm bậc lương" onClose={onClose}>
            <div className="flex items-center gap-2 mb-5 px-3 py-2.5 rounded-lg
                bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <span className="text-xs text-slate-400">Nhóm</span>
                <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">{group.code}</span>
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <span className="text-xs text-slate-400">Bảng</span>
                <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">{scaleCode}</span>
            </div>

            <div className="flex flex-col gap-4 mb-5">
                <div className="grid grid-cols-2 gap-3">
                    <FormField label="Bậc lương" required>
                        <FormInput name="level" type="number" min="1"
                            value={form.level} onChange={set} placeholder="VD: 1" />
                    </FormField>
                    <FormField label="Hệ số lương" required>
                        <FormInput name="coefficient" type="number" step="0.01" min="0"
                            value={form.coefficient} onChange={set} placeholder="VD: 1.35" />
                    </FormField>
                </div>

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
                    Lưu bậc lương
                </Button>
            </div>
        </ModalOverlay>
    );
}