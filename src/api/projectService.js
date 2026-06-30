import api from "@/lib/axios";

export const projectService = {
    getAll: (params) => api.get("/projects", { params }),

    getByProjectId: (projectId) => api.get(`/projects/${projectId}`),

    create: (data) => api.post("/projects", data),

    update: (projectId, data) => api.put(`/projects/${projectId}`, data),

    delete: (projectId) => api.delete(`/projects/${projectId}`),

    getUpcomingDeadlines: (params) => api.get("/projects/upcoming-deadlines", { params }),

    updateProgress: (projectId, data) => api.patch(`/projects/${projectId}/progress`, data),

    updateActualExpense: (projectId, data) => api.patch(`/projects/${projectId}/expense`, data),

    updateProjectStatus: (projectId, data) => api.patch(`/projects/${projectId}/status`, data),

    addTeamMember: (projectId, data) => api.post(`/projects/${projectId}/team`, data),

    getTeamMember: (projectId) => api.get(`/projects/${projectId}/team`),

    removeTeamMember: (projectId, employeeId) => api.delete(`/projects/${projectId}/team/${employeeId}`),

    addStage: (projectId, data) => api.post(`/projects/${projectId}/stages`, data),

    updateStage: (projectId, index, data) => api.put(`/projects/${projectId}/stages/${index}`, data),

    completeStage: (projectId, index) => api.patch(`/projects/${projectId}/stages/${index}/complete`),

    getStage: (projectId) => api.get(`/projects/${projectId}/stages`),

    removeStage: (projectId, index) => api.delete(`/projects/${projectId}/stages/${index}`),

    getProjectStats: (projectId) => api.get(`/projects/${projectId}/stats`),

};