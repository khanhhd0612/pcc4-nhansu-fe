import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { projectService } from "@/api/projectService";
import Button from "@/components/ui/Button";
import { FormField, FormInput } from "../FormFields";
import ModalOverlay from "./ModalOverlay";
import { EmployeeDropdown } from "../EmployeeDropdown";
import toast from "react-hot-toast";

const inputCls = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

export default function AddTeamModal({ projectId, onClose, onSuccess }) {
    const [employeeId, setEmployeeId] = useState("")
    const [role, setRole] = useState("")
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const toastId = toast.loading("Đang thêm thành viên...");

        try {
            await projectService.addTeamMember(projectId, {
                employeeId,
                role
            });

            toast.success("Thêm thành viên thành công", {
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
        <ModalOverlay title="Thêm thành viên" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <FormField label="Nhân viên" required>
                    <EmployeeDropdown
                        value={employeeId}
                        onChange={(name, value) => setEmployeeId(value)}
                    />
                </FormField>
                <FormField className="mt-2" label="Vai trò" required>
                    <select
                        className={inputCls}
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="">-- Chọn vai trò --</option>
                        <option value="Project Manager">Project Manager</option>
                        <option value="Engineer">Engineer</option>
                        <option value="Supervisor">Supervisor</option>
                        <option value="Worker">Worker</option>
                        <option value="Safety Officer">Safety Officer</option>
                    </select>
                </FormField>
                <div className="flex justify-end gap-2 mt-2">
                    <Button onClick={onClose} variant="cancel">Hủy</Button>
                    <Button type="submit" variant="save" disabled={submitting}>
                        {submitting ? <FontAwesomeIcon icon={faSpinner} spin /> : "Thêm"}
                    </Button>
                </div>
            </form>
        </ModalOverlay>
    );
}