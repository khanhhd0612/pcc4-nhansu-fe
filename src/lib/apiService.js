import api from "./axios";

class ApiService {
    constructor(basePath) {
        this.basePath = basePath;
    }

    getAll(params) {
        return api.get(this.basePath, { params });
    }

    getById(id) {
        return api.get(`${this.basePath}/${id}`);
    }

    create(data) {
        return api.post(this.basePath, data);
    }

    update(id, data) {
        return api.patch(`${this.basePath}/${id}`, data);
    }

    delete(id) {
        return api.delete(`${this.basePath}/${id}`);
    }
}

export function createApiService(basePath) {
    return new ApiService(basePath);
}

export class EmployeeService extends ApiService {
    constructor() {
        super("/employees");
    }

    getStats() {
        return api.get("/employees/stats");
    }

    getByDepartment(department) {
        return api.get(`/employees/department/${department}`);
    }

    updateStatus(id, status) {
        return api.patch(`/employees/${id}/status`, { status });
    }

    hardDelete(id) {
        return api.delete(`/employees/${id}/hard`);
    }

    getSalary(id) {
        return api.get(`/employees/${id}/salary`);
    }

    updateSalary(id, data) {
        return api.patch(`/employees/${id}/salary`, data);
    }

    getProjects(id) {
        return api.get(`/employees/${id}/projects`);
    }

    assignToProject(id, data) {
        return api.post(`/employees/${id}/projects`, data);
    }

    unassignFromProject(id, projectId) {
        return api.delete(`/employees/${id}/projects/${projectId}`);
    }
}

export class ProjectService extends ApiService {
    constructor() {
        super("/projects");
    }

    getByProjectId(projectId) {
        return api.get(`/projects/${projectId}`);
    }

    getUpcomingDeadlines(params) {
        return api.get("/projects/upcoming-deadlines", { params });
    }

    updateProgress(projectId, data) {
        return api.patch(`/projects/${projectId}/progress`, data);
    }

    updateActualExpense(projectId, data) {
        return api.patch(`/projects/${projectId}/expense`, data);
    }

    updateProjectStatus(projectId, data) {
        return api.patch(`/projects/${projectId}/status`, data);
    }

    getTeamMember(projectId) {
        return api.get(`/projects/${projectId}/team`);
    }

    addTeamMember(projectId, data) {
        return api.post(`/projects/${projectId}/team`, data);
    }

    removeTeamMember(projectId, employeeId) {
        return api.delete(`/projects/${projectId}/team/${employeeId}`);
    }

    addStage(projectId, data) {
        return api.post(`/projects/${projectId}/stages`, data);
    }

    updateStage(projectId, index, data) {
        return api.put(`/projects/${projectId}/stages/${index}`, data);
    }

    completeStage(projectId, index) {
        return api.patch(`/projects/${projectId}/stages/${index}/complete`);
    }

    getStage(projectId) {
        return api.get(`/projects/${projectId}/stages`);
    }

    removeStage(projectId, index) {
        return api.delete(`/projects/${projectId}/stages/${index}`);
    }

    getProjectStats(projectId) {
        return api.get(`/projects/${projectId}/stats`);
    }
}

export class SalaryScaleService extends ApiService {
    constructor() {
        super("/salary-scales");
    }

    getByCode(code) {
        return api.get(`/salary-scales/code/${code}`);
    }

    getDropdown() {
        return api.get("/salary-scales/dropdown");
    }

    activate(id) {
        return api.patch(`/salary-scales/${id}/activate`);
    }

    deactivate(id) {
        return api.patch(`/salary-scales/${id}/deactivate`);
    }

    toggleActive(id, isActive) {
        return isActive
            ? api.patch(`/salary-scales/${id}/activate`)
            : api.patch(`/salary-scales/${id}/deactivate`);
    }
}

export class SalaryGroupService extends ApiService {
    constructor() {
        super("/salary-groups");
    }

    getDropdown(scaleCode) {
        return api.get("/salary-groups/dropdown", { params: { scaleCode } });
    }

    toggleActive(id) {
        return api.patch(`/salary-groups/${id}/activate`);
    }
}

export class SalaryLevelService extends ApiService {
    constructor() {
        super("/salary-levels");
    }

    getDropdown(groupCode) {
        return api.get("/salary-levels/dropdown", { params: { groupCode } });
    }
}

export class DepartmentService extends ApiService {
    constructor() {
        super("/departments");
    }
}

export class AuthService extends ApiService {
    constructor() {
        super("/auth");
    }

    login(credentials) {
        return api.post("/auth/login", credentials);
    }

    logout() {
        return api.post("/auth/logout");
    }

    refresh() {
        return api.post("/auth/refresh");
    }

    getMe() {
        return api.get("/auth/me");
    }
}
