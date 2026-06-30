import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { employeeService } from "@/api/employeeService";

const QUERY_KEY = ["employees"];

export function useEmployees(params = {}) {
    return useQuery({
        queryKey: [...QUERY_KEY, params],
        queryFn: () => employeeService.getAll(params),
        select: (res) => res.data,
    });
}

export function useEmployee(id) {
    return useQuery({
        queryKey: [...QUERY_KEY, "detail", id],
        queryFn: () => employeeService.getById(id),
        enabled: !!id,
        select: (res) => res.data,
    });
}

export function useEmployeeStats() {
    return useQuery({
        queryKey: [...QUERY_KEY, "stats"],
        queryFn: employeeService.getStats,
        select: (res) => res.data,
    });
}

export function useCreateEmployee() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: employeeService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useUpdateEmployee(id) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => employeeService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", id] });
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useDeleteEmployee() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: employeeService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useUpdateEmployeeStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, status }) => employeeService.updateStatus(id, status),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", id] });
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useEmployeeSalary(id) {
    return useQuery({
        queryKey: [...QUERY_KEY, id, "salary"],
        queryFn: () => employeeService.getSalary(id),
        enabled: !!id,
        select: (res) => res.data,
    });
}

export function useEmployeeProjects(id) {
    return useQuery({
        queryKey: [...QUERY_KEY, id, "projects"],
        queryFn: () => employeeService.getProjects(id),
        enabled: !!id,
        select: (res) => res.data,
    });
}

export function useAssignToProject(employeeId) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => employeeService.assignToProject(employeeId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, employeeId, "projects"] });
        },
    });
}

export function useUnassignFromProject(employeeId) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (projectId) => employeeService.unassignFromProject(employeeId, projectId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, employeeId, "projects"] });
        },
    });
}
