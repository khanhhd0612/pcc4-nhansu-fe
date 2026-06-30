import { salaryScaleService } from "@/api/salaryScaleService";
import Button from "@/components/ui/Button";
import { FormField, FormInput, FormTextarea } from "@/features/projects/components/FormFields";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { faFloppyDisk, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CreateModal({ onClose, onSuccess }) {
    const [form, setForm] = useState({ code: "", name: "", description: "" });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const set = (name, val) => {
        setForm(f => ({ ...f, [name]: val }));
        setErrors(e => ({ ...e, [name]: "" }));
    };

    const validate = () => {
        const e = {};
        if (!form.code.trim()) e.code = "Trường này là bắt buộc";
        if (!form.name.trim()) e.name = "Trường này là bắt buộc";
        return e;
    };

    const handleSubmit = async () => {
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        const toastId = toast.loading("Đang tạo bảng lương…");
        setSubmitting(true);
        try {
            const res = await salaryScaleService.create({
                code: form.code.trim(),
                name: form.name.trim(),
                description: form.description.trim() || undefined,
            });
            if (res.success) {
                toast.success("Tạo bảng lương thành công!", { id: toastId });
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
        <ModalOverlay title="Thêm bảng lương mới" onClose={onClose}>
            <div className="flex flex-col gap-4 mb-5">
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="Mã bảng lương" error={errors.code} required>
                        <FormInput name="code" value={form.code}
                            onChange={set} error={errors.code}
                            placeholder="VD: A, B, C…" />
                    </FormField>

                    <FormField label="Tên bảng lương" error={errors.name} required className="col-span-1">
                        <FormInput name="name" value={form.name}
                            onChange={set} error={errors.name}
                            placeholder="VD: Bảng lương chuyên môn" />
                    </FormField>
                </div>

                <FormField label="Mô tả">
                    <FormTextarea name="description" value={form.description}
                        onChange={set} rows={3}
                        placeholder="Mô tả phạm vi áp dụng…" />
                </FormField>
            </div>

            <div className="flex justify-end gap-2">
                <Button onClick={onClose}>Huỷ</Button>
                <Button onClick={handleSubmit} disabled={submitting}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-600">
                    {submitting && <FontAwesomeIcon icon={faSpinner} spin />}
                    <FontAwesomeIcon icon={faFloppyDisk} className="text-xs" />
                    Lưu bảng lương
                </Button>
            </div>
        </ModalOverlay>
    );
}