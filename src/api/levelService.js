import api from "@/lib/axios";

export const levelService = {
    getByGroup: (groupCode) => api.get(`/salary-levels?groupCode=${groupCode}`),
    create: (data) => api.post("/salary-levels", data),
    update: (id, data) => api.patch(`/salary-levels/${id}`, data),
};