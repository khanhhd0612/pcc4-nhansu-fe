import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { projectService } from "@/api/projectService";
import Button from "@/components/ui/Button";
import { FormField, FormInput } from "../FormFields";
import { FormDatePicker } from "../FormDatePicker";
import ModalOverlay from "./ModalOverlay";
import toast from "react-hot-toast";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export default function EditStageModal({ projectId, stageIndex, stage, onClose, onSuccess }) {
    const [stageName, setStageName] = useState(stage.stageName ?? "");
    const [startDate, setStartDate] = useState(stage.startDate?.slice(0, 10) ?? "");
    const [endDate, setEndDate] = useState(stage.endDate?.slice(0, 10) ?? "");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stageName.trim() || !startDate || !endDate) {
            toast.error("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        if (new Date(endDate) < new Date(startDate)) {
            toast.error("Ngày kết thúc phải sau ngày bắt đầu");
            return;
        }

        setSubmitting(true);

        const toastId = toast.loading("Đang cập nhật giai đoạn...");

        try {
            await projectService.updateStage(projectId, stageIndex, {
                stageName: stageName.trim(),
                startDate,
                endDate
            });

            toast.success("Cập nhật giai đoạn thành công", {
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
        <ModalOverlay title="Chỉnh sửa giai đoạn" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <FormField label="Tên giai đoạn" required>
                    <FormInput
                        className={inputCls}
                        placeholder="VD: Thiết kế móng"
                        value={stageName}
                        onChange={(name, value) => setStageName(value)}
                    />
                </FormField>
                <div className="grid grid-cols-2 gap-3 mt-2">
                    <FormField label="Ngày bắt đầu" required>
                        <FormDatePicker
                            type="date"
                            value={startDate}
                            placeholder="DD/MM/YYYY"
                            onChange={(name, value) => setStartDate(value)}
                        />
                    </FormField>
                    <FormField label="Ngày kết thúc" required>
                        <FormDatePicker
                            type="date"
                            value={endDate}
                            placeholder="DD/MM/YYYY"
                            onChange={(name, value) => setEndDate(value)}
                        />
                    </FormField>
                </div>
                <div className="flex justify-end gap-2 mt-2">
                    <Button onClick={onClose} variant="cancel">Hủy</Button>
                    <Button type="submit" variant="save" disabled={submitting}>
                        {submitting ? <FontAwesomeIcon icon={faSpinner} spin /> : "Lưu"}
                    </Button>
                </div>
            </form>
        </ModalOverlay>
    );
}