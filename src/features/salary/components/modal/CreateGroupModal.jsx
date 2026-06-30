import { salaryGroupService } from "@/api/salaryGroupService";
import Button from "@/components/ui/Button";
import { FormField, FormInput } from "@/features/projects/components/FormFields";
import ModalOverlay from "@/features/projects/components/modal/ModalOverlay";
import { faFloppyDisk, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CreateGroupModal({ scale, onClose, onSuccess }) {
    const [code, setCode] = useState("");
    const [maxLevel, setMaxLevel] = useState(1)
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!code.trim()) { setError("Trường này là bắt buộc"); return; }

        const toastId = toast.loading("Đang tạo nhóm lương…");
        setSubmitting(true);
        try {
            const res = await salaryGroupService.create({
                scale: scale.id,
                scaleCode: scale.code,
                maxLevel,
                code: code.trim().toUpperCase(),
            });
            if (res.success) {
                toast.success("Tạo nhóm lương thành công!", { id: toastId });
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
        <ModalOverlay title="Thêm nhóm lương" onClose={onClose}>
            <div className="mb-5">
                <div className="flex items-center gap-2 mb-4 px-3 py-2.5 rounded-lg
                    bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <span className="text-xs text-slate-400">Bảng lương</span>
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {scale.code}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">— {scale.name}</span>
                </div>

                <FormField label="Mã nhóm lương" error={error} required>
                    <FormInput
                        name="code"
                        value={code}
                        onChange={(_, val) => { setCode(val); setError(""); }}
                        error={error}
                        placeholder={`VD: ${scale.code}1, ${scale.code}2…`}
                    />
                </FormField>
                <FormField className="mt-2" label="Tổng số bậc" error={error} required>
                    <FormInput
                        name="maxLevel"
                        value={maxLevel}
                        onChange={(_, val) => { setMaxLevel(val); setError(""); }}
                        error={error}
                    />
                </FormField>
            </div>

            <div className="flex justify-end gap-2">
                <Button onClick={onClose}>Huỷ</Button>
                <Button onClick={handleSubmit} disabled={submitting}>
                    {submitting
                        ? <FontAwesomeIcon icon={faSpinner} spin />
                        : <FontAwesomeIcon icon={faFloppyDisk} className="text-xs" />
                    }
                    Lưu nhóm lương
                </Button>
            </div>
        </ModalOverlay>
    );
}