import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { salaryGroupService } from "@/api/salaryGroupService";

const QUERY_KEY = ["salary-groups"];

export function useSalaryGroups(scaleCode) {
    return useQuery({
        queryKey: [...QUERY_KEY, scaleCode],
        queryFn: () => salaryGroupService.getByScale(scaleCode),
        enabled: !!scaleCode,
        select: (res) => res.data,
    });
}

export function useSalaryGroupDropdown(scaleCode) {
    return useQuery({
        queryKey: [...QUERY_KEY, "dropdown", scaleCode],
        queryFn: () => salaryGroupService.getByScale(scaleCode),
        enabled: !!scaleCode,
        select: (res) => res.data,
        staleTime: 1000 * 60 * 5,
    });
}

export function useCreateSalaryGroup() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: salaryGroupService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useUpdateSalaryGroup() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }) => salaryGroupService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}

export function useToggleSalaryGroupActive() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: salaryGroupService.toggleActive,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
}
