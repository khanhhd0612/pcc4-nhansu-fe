import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { projectService } from "@/api/projectService";
import Button from "@/components/ui/Button";
import { FormField } from "../FormFields";
import ModalOverlay from "./ModalOverlay";
import toast from "react-hot-toast";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export default function UpdateExpenseModal({ projectId, currency, currentValue, onClose, onSuccess }) {
    const [value, setValue] = useState(currentValue ?? 0);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        const amount = Number(value);

        if (isNaN(amount) || amount < 0) {
            toast.error("Chi phí phải là số hợp lệ và >= 0");
            return;
        }

        setSubmitting(true);

        const toastId = toast.loading("Đang cập nhật chi phí...");

        try {
            await projectService.updateActualExpense(projectId, { amount });

            toast.success("Cập nhật chi phí thành công", {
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
        <ModalOverlay title="Cập nhật chi phí thực tế" onClose={onClose}>
            <FormField label={`Chi phí thực tế (${currency})`} required>
                <input
                    type="number"
                    min="0"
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