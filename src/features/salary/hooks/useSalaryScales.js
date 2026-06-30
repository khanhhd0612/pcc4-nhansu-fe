import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { salaryScaleService } from "@/api/salaryScaleService";

const QUERY_KEY = ["salary-scales"];

export function useSalaryScales(params = {}) {
    return useQuery({
        queryKey: [...QUERY_KEY, "list", params],
        queryFn: () => salaryScaleService.getAll(params),
        select: (res) => res.data,
    });
}

export function useSalaryScale(id) {
    return useQuery({
        queryKey: [...QUERY_KEY, "detail", id],
        queryFn: () => salaryScaleService.getById(id),
        enabled: !!id,
        select: (res) => res.data,
    });
}

export function useSalaryScaleByCode(code) {
    return useQuery({
        queryKey: [...QUERY_KEY, "code", code],
        queryFn: () => salaryScaleService.getByCode(code),
        enabled: !!code,
        select: (res) => res.data,
    });
}

export function useSalaryScaleDropdown() {
    return useQuery({
        queryKey: [...QUERY_KEY, "dropdown"],
        queryFn: salaryScaleService.getDropdown,
        select: (res) => res.data,
        staleTime: 1000 * 60 * 5,
    });
}

export function useCreateSalaryScale() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: salaryScaleService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useUpdateSalaryScale() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => salaryScaleService.update(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "detail", id] });
            queryClient.invalidateQueries({ queryKey: [...QUERY_KEY, "list"] });
        },
    });
}

export function useToggleSalaryScaleActive() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, isActive }) => salaryScaleService.toggleActive(id, isActive),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}
