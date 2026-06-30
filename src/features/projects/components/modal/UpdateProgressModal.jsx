import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { projectService } from "@/api/projectService";
import Button from "@/components/ui/Button";
import { FormField } from "../FormFields";
import ModalOverlay from "./ModalOverlay";
import toast from "react-hot-toast";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export default function UpdateProgressModal({ projectId, currentValue, onClose, onSuccess }) {
    const [value, setValue] = useState(currentValue ?? 0);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        const percentage = Number(value);

        if (isNaN(percentage) || percentage < 0 || percentage > 100) {
            toast.error("Tiến độ phải nằm trong khoảng 0 đến 100%");
            return;
        }

        if (submitting) return;

        setSubmitting(true);

        const toastId = toast.loading("Đang cập nhật tiến độ...");

        try {
            await projectService.updateProgress(projectId, {
                percentage,
            });

            toast.success("Cập nhật tiến độ thành công", {
                id: toastId,
            });

            onSuccess();
            onClose();
        } catch (err) {
            toast.error(
                err?.response?.data?.message ||
                "Có lỗi xảy ra. Vui lòng thử lại.",
                { id: toastId }
            );
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <ModalOverlay title="Cập nhật tiến độ" onClose={onClose}>
            <FormField label="Phần trăm hoàn thành (0–100)" required>
                <input
                    type="number"
                    min="0"
                    max="100"
                    className={inputCls}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
            </FormField>
            <div className="flex justify-end gap-2">
                <Button onClick={onClose} variant="cancel">Hủy</Button>
                <Button onClick={handleSubmit} variant="save" disabled={submitting}>
                    {submitting ? <FontAwesomeIcon icon={faSpinner} spin /> : "Lưu"}
                </Button>
            </div>
        </ModalOverlay>
    );
}