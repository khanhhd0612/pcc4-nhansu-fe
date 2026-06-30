import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { projectService } from "@/api/projectService";
import Button from "@/components/ui/Button";
import ModalOverlay from "./ModalOverlay";
import toast from "react-hot-toast";

export default function DeleteProjectModal({ projectId, projectName, onClose }) {
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);

    const handleDelete = async () => {
        if (submitting) return;

        setSubmitting(true);

        const toastId = toast.loading("Đang xóa dự án...");

        try {
            await projectService.delete(projectId);

            toast.success("Xóa dự án thành công", {
                id: toastId,
            });

            navigate("/projects");
        } catch (err) {
            toast.error(
                err?.response?.data?.message ||
                "Có lỗi xảy ra. Vui lòng thử lại.",
                { id: toastId }
            );

            setSubmitting(false);
        }
    };


    return (
        <ModalOverlay title="Xác nhận xóa dự án" onClose={onClose}>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-2">
                Bạn có chắc muốn xóa dự án{" "}
                <strong className="text-slate-800 dark:text-white">"{projectName}"</strong>?<br />
                <span className="text-red-500 dark:text-red-400 text-xs">Hành động này không thể hoàn tác.</span>
            </p>
            <div className="flex justify-end gap-2">
                <Button onClick={onClose} variant="cancel">Hủy</Button>
                <Button onClick={handleDelete} variant="red" disabled={submitting} className="px-4 py-2 text-sm font-medium">
                    {submitting ? <FontAwesomeIcon icon={faSpinner} spin /> : "Xóa"}
                </Button>
            </div>
        </ModalOverlay>
    );
}