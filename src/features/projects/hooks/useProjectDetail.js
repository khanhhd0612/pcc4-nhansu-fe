import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { projectService } from "@/api/projectService";

export function useProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const load = useCallback(async () => {
        if (!id) return;
        try {
            setIsLoading(true);
            setError("");
            const res = await projectService.getByProjectId(id);
            if (res?.success) {
                setProject(res.data);
            } else {
                setError(res?.message ?? "Không tìm thấy dự án.");
            }
        } catch {
            setError("Có lỗi xảy ra khi tải dự án.");
        } finally {
            setIsLoading(false);
        }
    }, [id]);

    useEffect(() => { load(); }, [load]);

    return {
        project,
        isLoading,
        error,
        refetch: load,
        goBack: () => navigate("/projects"),
    };
}