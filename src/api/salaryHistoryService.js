import api from "@/lib/axios";

export const salaryHistoryService = {
    getByEmployee: (employeeId, params = { sort: 'createdAt:desc' }) =>
    api.get(`/salary-history/employees/${employeeId}`, { params }),

    getCurrentByEmployee: (employeeId) =>
        api.get(`/salary-history/employees/${employeeId}/current`),

    getAtDate: (employeeId, date) =>
        api.get(`/salary-history/employees/${employeeId}/at`, { params: { date } }),

    getAll: (params = {}) =>
        api.get(`/salary-history`, { params }),

    getDueForReview: (dueSoonDays = 30) =>
        api.get(`/salary-history/due-for-review`, { params: { dueSoonDays } }),

    getStatsByMonth: (year) =>
        api.get(`/salary-history/stats`, { params: { year } }),

    createInitial: (body) =>
        api.post(`/salary-history/initial`, body),

    promote: (employeeId, body) =>
        api.post(`/salary-history/employees/${employeeId}/promote`, body),

    createRecord: (body) =>
        api.post(`/salary-history`, body),

    bulkMinWageUpdate: (body) =>
        api.post(`/salary-history/bulk-min-wage-update`, body),
};