import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { projectService } from "@/api/projectService";
import toast from "react-hot-toast";
import { INITIAL_VALUES, validateField, validateAll } from "../constants/Createproject";

function setNestedValue(obj, path, value) {
    const keys = path.split(".");
    const result = structuredClone(obj);
    let cursor = result;
    for (let i = 0; i < keys.length - 1; i++) cursor = cursor[keys[i]];
    cursor[keys[keys.length - 1]] = value;
    return result;
}

function buildPayload(values) {
    return {
        ...values,
        estimatedDuration: values.estimatedDuration
            ? Number(values.estimatedDuration)
            : undefined,
        budget: {
            ...values.budget,
            estimatedBudget: values.budget.estimatedBudget
                ? Number(values.budget.estimatedBudget)
                : 0,
            approvedBudget: values.budget.approvedBudget
                ? Number(values.budget.approvedBudget)
                : 0,
        },
        location: {
            address: values.location.address || undefined,
            district: values.location.district || undefined,
            city: values.location.city || undefined,
            coordinates: {
                lat: values.location.coordinates.lat
                    ? Number(values.location.coordinates.lat)
                    : undefined,
                lng: values.location.coordinates.lng
                    ? Number(values.location.coordinates.lng)
                    : undefined,
            },
        },
    };
}

export function useCreateProject() {
    const navigate = useNavigate();

    const [values, setValues] = useState(INITIAL_VALUES);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = useCallback((name, value) => {
        setValues((prev) => setNestedValue(prev, name, value));
        const err = validateField(name, value);
        setErrors((prev) => ({ ...prev, [name]: err }));
    }, []);

    const handleBlur = useCallback((name, value) => {
        const err = validateField(name, String(value ?? ""));
        if (err) setErrors((prev) => ({ ...prev, [name]: err }));
    }, []);

    const handleSubmit = useCallback(async (e) => {
        e?.preventDefault();

        const validationErrors = validateAll(values);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            toast.error("Vui lòng kiểm tra lại các trường bắt buộc.");
            const firstError = document.querySelector("[data-error='true']");
            firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        const toastId = toast.loading("Đang tạo dự án…");
        setIsSubmitting(true);

        try {
            const res = await projectService.create(buildPayload(values));
            if (res.success) {
                toast.success("Tạo dự án thành công!", { id: toastId });
                navigate("/projects");
            } else {
                toast.error(
                    res.message ?? "Tạo dự án thất bại. Vui lòng thử lại.",
                    { id: toastId }
                );
            }
        } catch (err) {
            toast.error(
                err?.response?.data?.message ?? "Có lỗi xảy ra. Vui lòng thử lại.",
                { id: toastId }
            );
        } finally {
            setIsSubmitting(false);
        }
    }, [values, navigate]);

    const handleCancel = useCallback(() => {
        navigate("/projects");
    }, [navigate]);

    return {
        values,
        errors,
        isSubmitting,
        handleChange,
        handleBlur,
        handleSubmit,
        handleCancel,
    };
}