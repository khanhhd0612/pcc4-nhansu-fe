import { useQuery } from "@tanstack/react-query";
import { departmentService } from "@/api/departmentService";

const QUERY_KEY = ["departments"];

export function useDepartments(params = {}) {
    return useQuery({
        queryKey: [...QUERY_KEY, params],
        queryFn: () => departmentService.getAll(params),
        select: (res) => res.data,
        staleTime: 1000 * 60 * 5,
    });
}

export function useDepartmentDropdown() {
    return useQuery({
        queryKey: [...QUERY_KEY, "dropdown"],
        queryFn: () => departmentService.getAll(),
        select: (res) => res.data ?? [],
        staleTime: 1000 * 60 * 10,
    });
}
