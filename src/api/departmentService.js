import api from "@/lib/axios";

export const departmentService = {
    getAll: (params) => api.get("/departments", { params }),
};