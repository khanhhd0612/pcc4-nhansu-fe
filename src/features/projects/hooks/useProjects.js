import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "@/api/projectService";

const QUERY_KEY = ["projects"];

export function useProjects(params = {}) {
    return useQuery({
        queryKey: [...QUERY_KEY, "list", params],
        queryFn: () => projectService.getAll(params),
        select: (res) => res.data,
    });
}

export function useProject(id) {
    return useQuery({
        queryKey: [...QUERY_KEY, "detail", id],
        queryFn: () => projectService.getByProjectId(id),
        enabled: !!id,
        select: (res) => res.data,
    });
}

export function useUpcomingDeadlines(params = {}) {
    return useQuery({
        queryKey: [...QUERY_KEY, "upcoming-deadlines", params],
        queryFn: () => projectService.getUpcomingDeadlines(params),
        select: (res) => res.data,
    });
}

export function useProjectStats(id) {
    return useQuery({
        queryKey: [...QUERY_KEY, id, "stats"],
        queryFn: () => projectService.getProjectStats(id),
        enabled: !!id,
        select: (res) => res.data,
    });
}

export function useProjectTeam(projectId) {
    return useQuery({
        queryKey: [...QUERY_KEY, projectId, "team"],
        queryFn: () => projectService.getTeamMember(projectId),
        enabled: !!projectId,
        select: (res) => res.data,
    });
}

export function useProjectStages(projectId) {
    return useQuery({
        queryKey: [...QUERY_KEY, projectId, "stages"],
        queryFn: () => projectService.getStage(projectId),
        enabled: !!projectId,
        select: (res) => res.data,
    });
}

export function useCreateProject() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: projectService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useUpdateProject(id) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => projectService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", id] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "list"] });
        },
    });
}

export function useDeleteProject() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: projectService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useUpdateProjectProgress() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, data }) => projectService.updateProgress(projectId, data),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useUpdateProjectExpense() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, data }) => projectService.updateActualExpense(projectId, data),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useUpdateProjectStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, data }) => projectService.updateProjectStatus(projectId, data),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useAddTeamMember() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, data }) => projectService.addTeamMember(projectId, data),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, projectId, "team"] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useRemoveTeamMember() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, employeeId }) => projectService.removeTeamMember(projectId, employeeId),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, projectId, "team"] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useAddStage() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, data }) => projectService.addStage(projectId, data),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, projectId, "stages"] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useUpdateStage() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, index, data }) => projectService.updateStage(projectId, index, data),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, projectId, "stages"] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useCompleteStage() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, index }) => projectService.completeStage(projectId, index),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, projectId, "stages"] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}

export function useRemoveStage() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ projectId, index }) => projectService.removeStage(projectId, index),
        onSuccess: (_, { projectId }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, projectId, "stages"] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", projectId] });
        },
    });
}
