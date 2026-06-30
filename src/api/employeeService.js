import api from "@/lib/axios";

// ── Helper: build FormData từ plain object ─────────────────────────────────
// - File → append trực tiếp (BE nhận và upload lên Cloudinary)
// - object/array (salary, emergencyContact) → JSON.stringify
// - primitive → String(val)
function toFormData(data) {
    if (data instanceof FormData) return data;
    const fd = new FormData();
    Object.entries(data).forEach(([key, val]) => {
        if (val === undefined || val === null) return;
        if (val instanceof File)        fd.append(key, val);
        else if (typeof val === "object") fd.append(key, JSON.stringify(val));
        else                              fd.append(key, String(val));
    });
    return fd;
}

// Trả về true nếu data chứa ít nhất 1 File (cần gửi multipart)
function hasFile(data) {
    if (data instanceof FormData) return true;
    return Object.values(data ?? {}).some(v => v instanceof File);
}

// POST với content-type tự động theo data
function postAuto(url, data) {
    return hasFile(data)
        ? api.post(url, toFormData(data), { headers: { "Content-Type": "multipart/form-data" } })
        : api.post(url, data);
}

// PATCH với content-type tự động theo data
function patchAuto(url, data) {
    return hasFile(data)
        ? api.patch(url, toFormData(data), { headers: { "Content-Type": "multipart/form-data" } })
        : api.patch(url, data);
}

// ── Service ────────────────────────────────────────────────────────────────
export const employeeService = {
    // ── Danh sách & tổng quan ────────────────────────────────────────────
    // GET /employees?page=&limit=&search=&status=&employmentType=
    getAll: (params) => api.get("/employees", { params }),

    // GET /employees/stats
    getStats: () => api.get("/employees/stats"),

    // GET /employees/department/:department
    getByDepartment: (department) => api.get(`/employees/department/${department}`),

    // ── CRUD nhân viên ───────────────────────────────────────────────────
    // GET /employees/:id
    getById: (id) => api.get(`/employees/${id}`),

    // POST /employees
    // Nếu data.profileImage là File → gửi multipart/form-data
    // BE nhận file "profileImage" và tự upload lên Cloudinary, lưu URL vào DB
    //
    // Gọi có ảnh  : employeeService.create({ fullName, profileImage: File, salary: {…}, … })
    // Gọi không ảnh: employeeService.create({ fullName, salary: {…}, … })
    create: (data) => postAuto("/employees", data),

    // PATCH /employees/:id
    // Tương tự create — nếu muốn đổi ảnh thì truyền profileImage: File
    //
    // Đổi ảnh    : employeeService.update(id, { profileImage: File })
    // Chỉ text   : employeeService.update(id, { position: "…" })
    update: (id, data) => patchAuto(`/employees/${id}`, data),

    // DELETE /employees/:id  (soft delete)
    delete: (id) => api.delete(`/employees/${id}`),

    // DELETE /employees/:id/hard
    hardDelete: (id) => api.delete(`/employees/${id}/hard`),

    // PATCH /employees/:id/status
    updateStatus: (id, status) => api.patch(`/employees/${id}/status`, { status }),

    // ── Lương ────────────────────────────────────────────────────────────
    // GET /employees/:id/salary
    getSalary: (id) => api.get(`/employees/${id}/salary`),

    // PATCH /employees/:id/salary
    updateSalary: (id, data) => api.patch(`/employees/${id}/salary`, data),

    // ── Dự án ────────────────────────────────────────────────────────────
    // GET /employees/:id/projects
    getProjects: (id) => api.get(`/employees/${id}/projects`),

    // POST /employees/:id/projects  — body: { projectId, role }
    assignToProject: (id, data) => api.post(`/employees/${id}/projects`, data),

    // DELETE /employees/:id/projects/:projectId
    unassignFromProject: (id, projectId) => api.delete(`/employees/${id}/projects/${projectId}`),
};