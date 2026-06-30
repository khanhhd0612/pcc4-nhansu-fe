import api from "@/lib/axios";

export const salaryGroupService = {
    dropDown: (scaleCode) => api.get(`/salary-groups/dropdown?scaleCode=${scaleCode}`),
    create: (data) => api.post("/salary-groups", data),
    update: (id, data) => api.patch(`/salary-groups/${id}`, data),
    active: (id) => api.patch(`/salary-groups/${id}/activate`),
    deactivate: (id) => api.patch(`/salary-groups/${id}/deactivate`),
    getByCode: (code) => api.get(`/salary-groups/code/${code}`),
    getByScale: (scaleCode) => api.get(`/salary-groups?scaleCode=${scaleCode}`),
};