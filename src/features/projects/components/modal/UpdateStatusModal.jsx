import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { projectService } from "@/api/projectService";
import Button from "@/components/ui/Button";
import { FormField } from "../FormFields";
import ModalOverlay from "./ModalOverlay";
import toast from "react-hot-toast";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export default function UpdateStatusModal({ projectId, currentStatus, onClose, onSuccess }) {
    const [value, setValue] = useState(currentStatus ?? "planning");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (submitting) return;

        if (!value) {
            toast.error("Vui lòng chọn trạng thái");
            return;
        }

        if (value === currentStatus) {
            toast("Trạng thái chưa thay đổi");
            return;
        }

        setSubmitting(true);

        const toastId = toast.loading("Đang cập nhật trạng thái...");

        try {
            await projectService.updateProjectStatus(projectId, {
                status: value,
            });

            toast.success("Cập nhật trạng thái thành công", {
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
        <ModalOverlay title="Cập nhật trạng thái" onClose={onClose}>
            <FormField label="Trạng thái mới" required>
                <select
                    className={inputCls}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                >
                    <option value="planning">Lên kế hoạch</option>
                    <option value="in_progress">Đang thực hiện</option>
                    <option value="paused">Tạm dừng</option>
                    <option value="completed">Hoàn thành</option>
                    <option value="cancelled">Đã hủy</option>
                </select>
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