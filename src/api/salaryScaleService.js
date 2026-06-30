import api from "@/lib/axios";

export const salaryScaleService = {
    // Lấy danh sách (có filter)
    getAll: (params) => api.get("/salary-scales", { params }),

    // Lấy theo ID
    getById: (id) => api.get(`/salary-scales/${id}`),

    // Lấy theo code
    getByCode: (code) => api.get(`/salary-scales/code/${code}`),

    // Dropdown (thường chỉ trả về name + id)
    getDropdown: () => api.get("/salary-scales/dropdown"),

    getGroupDropdown: (scaleCode) => api.get('/salary-groups/dropdown', { params: { scaleCode } }),
    
    getLevelDropdown: (groupCode) => api.get('/salary-levels/dropdown', { params: { groupCode } }),

    // Tạo mới
    create: (data) => api.post("/salary-scales", data),

    // Cập nhật
    update: (id, data) => api.patch(`/salary-scales/${id}`, data),

    // Bật (activate)
    activate: (id) => api.patch(`/salary-scales/${id}/activate`),

    // Tắt (deactivate)
    deactivate: (id) => api.patch(`/salary-scales/${id}/deactivate`),

    // Toggle nhanh (tuỳ backend bạn xử lý)
    toggleActive: (id, isActive) => {
        if (isActive) {
            return api.patch(`/salary-scales/${id}/activate`);
        }
        return api.patch(`/salary-scales/${id}/deactivate`);
    },
};
