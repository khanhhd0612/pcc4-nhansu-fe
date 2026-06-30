import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner, faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { salaryScaleService } from "@/api/salaryScaleService";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { FormField, FormInput, FormTextarea } from "@/features/projects/components/FormFields";
import Button from "@/components/ui/Button";

export default function UpdateModal({ scale, onClose, onSuccess }) {
    const [form, setForm] = useState({
        name: scale.name ?? "",
        description: scale.description ?? "",
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const set = (name, val) => {
        setForm(f => ({ ...f, [name]: val }));
        setErrors(e => ({ ...e, [name]: "" }));
    };

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Trường này là bắt buộc";
        return e;
    };

    const handleSubmit = async () => {
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        const toastId = toast.loading("Đang cập nhật…");
        setSubmitting(true);
        try {
            const res = await salaryScaleService.update(scale._id, {
                name: form.name.trim(),
                description: form.description.trim(),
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
        <ModalOverlay title={`Chỉnh sửa bảng lương · ${scale.code}`} onClose={onClose}>
            <div className="flex flex-col gap-4 mb-5">

                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg
                    bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0">Mã bảng lương</span>
                    <span className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        {scale.code}
                    </span>
                </div>

                <FormField label="Tên bảng lương" error={errors.name} required>
                    <FormInput name="name" value={form.name}
                        onChange={set} error={errors.name}
                        placeholder="VD: Bảng lương chuyên môn" />
                </FormField>

                <FormField label="Mô tả">
                    <FormTextarea name="description" value={form.description}
                        onChange={set} rows={3}
                        placeholder="Mô tả phạm vi áp dụng…" />
                </FormField>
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