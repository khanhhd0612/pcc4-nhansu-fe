import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUsers,
    faMagnifyingGlass,
    faFilter,
    faXmark,
    faArrowUpAZ,
    faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { employeeService } from "@/api/employeeService";
import Button from "@/components/ui/Button";
import EmployeeRow from "@/features/employees/components/EmployeeRow";
import DepartmentSelect from "@/features/employees/components/DepartmentSelect";
import LoadingState, { TableSkeleton } from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";

const STATUS_OPTIONS = [
    { value: "", label: "Tất cả trạng thái" },
    { value: "active", label: "Đang làm việc" },
    { value: "inactive", label: "Đã nghỉ việc" },
    { value: "on_leave", label: "Đang nghỉ phép" },
    { value: "terminated", label: "Đã chấm dứt HĐ" },
];

const TYPE_OPTIONS = [
    { value: "", label: "Tất cả loại hình" },
    { value: "full-time", label: "Toàn thời gian" },
    { value: "part-time", label: "Bán thời gian" },
    { value: "contract", label: "Hợp đồng" },
    { value: "temporary", label: "Tạm thời" },
];

const SORT_OPTIONS = [
    { value: "createdAt:desc", label: "Mới nhất" },
    { value: "createdAt:asc", label: "Cũ nhất" },
    { value: "fullName:asc", label: "Tên A → Z" },
    { value: "fullName:desc", label: "Tên Z → A" },
    { value: "hireDate:desc", label: "Vào làm mới nhất" },
    { value: "hireDate:asc", label: "Vào làm sớm nhất" },
];

const LIMIT_OPTIONS = [10, 20];

const INIT_FILTERS = {
    employeeCode: "",
    department: "",
    status: "",
    employmentType: "",
    sortBy: "createdAt:desc",
    limit: 10,
};

function countActiveFilters(f) {
    return [f.department, f.status, f.employmentType, f.employeeCode].filter(Boolean).length;
}

const selCls =
    "h-8 px-3 rounded-lg text-xs border outline-none cursor-pointer transition-all " +
    "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 " +
    "text-slate-700 dark:text-slate-200 " +
    "focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20";

const activeBadge =
    "bg-indigo-50 dark:bg-indigo-500/15 border-indigo-300 dark:border-indigo-500/40 text-indigo-600 dark:text-indigo-400";

export default function EmployeePage() {
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState(INIT_FILTERS);
    const [showFilters, setShowFilters] = useState(false);

    const setFilter = (key, val) => setFilters((f) => ({ ...f, [key]: val }));
    const resetFilters = () => {
        setFilters(INIT_FILTERS);
        setPage(1);
    };

    const activeCount = countActiveFilters(filters);

    const { data, isLoading, error, isFetching, refetch } = useQuery({
        queryKey: [
            "employees",
            "list",
            {
                page,
                limit: filters.limit,
                sortBy: filters.sortBy,
                department: filters.department,
                status: filters.status,
                employmentType: filters.employmentType,
                employeeCode: filters.employeeCode,
            },
        ],
        queryFn: () =>
            employeeService.getAll({
                page,
                limit: filters.limit,
                sortBy: filters.sortBy,
                ...(filters.department && { department: filters.department }),
                ...(filters.status && { status: filters.status }),
                ...(filters.employmentType && { employmentType: filters.employmentType }),
                ...(filters.employeeCode && { employeeCode: filters.employeeCode }),
            }),
        select: (res) => res.data,
        keepPreviousData: true,
    });

    const employees = data?.results ?? [];
    const totalResults = data?.totalResults ?? 0;
    const totalPages = data?.totalPages ?? 1;

    useEffect(() => {
        setPage(1);
    }, [
        filters.department,
        filters.status,
        filters.employmentType,
        filters.sortBy,
        filters.limit,
        filters.employeeCode,
    ]);

    const from = totalResults === 0 ? 0 : (page - 1) * filters.limit + 1;
    const to = Math.min(page * filters.limit, totalResults);

    return (
        <div className="pb-16 text-slate-800 dark:text-slate-100">
            <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Quản lý nhân viên
                    </h1>
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                        {totalResults > 0
                            ? `${totalResults} nhân viên trong hệ thống`
                            : "Danh sách toàn bộ nhân sự"}
                    </p>
                </div>
                <Link to="/employees/create">
                    <Button>
                        <FontAwesomeIcon icon={faUsers} className="text-xs" />
                        Thêm nhân viên
                    </Button>
                </Link>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 mb-4 flex flex-col gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                    <div className="relative flex-1 min-w-40 max-w-xs">
                        <FontAwesomeIcon
                            icon={faMagnifyingGlass}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none"
                        />
                        <input
                            value={filters.employeeCode}
                            onChange={(e) => setFilter("employeeCode", e.target.value)}
                            placeholder="Tìm mã nhân viên…"
                            className="w-full h-8 pl-8 pr-3 rounded-lg text-xs border outline-none transition-all bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                        />
                    </div>

                    <button
                        onClick={() => setShowFilters((v) => !v)}
                        className={`inline-flex items-center gap-2 h-8 px-3 rounded-lg text-xs font-medium border transition-all ${
                            showFilters || activeCount > 0
                                ? activeBadge
                                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300"
                        }`}
                    >
                        <FontAwesomeIcon icon={faFilter} className="text-[10px]" />
                        Bộ lọc
                        {activeCount > 0 && (
                            <span className="w-4 h-4 flex items-center justify-center rounded-full bg-indigo-600 text-white text-[9px] font-bold leading-none">
                                {activeCount}
                            </span>
                        )}
                    </button>

                    {activeCount > 0 && (
                        <button
                            onClick={resetFilters}
                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
                            Xoá lọc
                        </button>
                    )}

                    <div className="flex-1" />

                    <div className="flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faArrowUpAZ} className="text-slate-400 text-xs" />
                        <select
                            value={filters.sortBy}
                            onChange={(e) => setFilter("sortBy", e.target.value)}
                            className={selCls}
                        >
                            {SORT_OPTIONS.map((o) => (
                                <option key={o.value} value={o.value}>
                                    {o.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <select
                        value={filters.limit}
                        onChange={(e) => setFilter("limit", Number(e.target.value))}
                        className={selCls}
                    >
                        {LIMIT_OPTIONS.map((l) => (
                            <option key={l} value={l}>
                                {l} / trang
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={() => refetch()}
                        disabled={isLoading || isFetching}
                        title="Tải lại"
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors"
                    >
                        <FontAwesomeIcon
                            icon={faRotateRight}
                            className={`text-xs ${isLoading || isFetching ? "animate-spin" : ""}`}
                        />
                    </button>
                </div>

                {showFilters && (
                    <div className="flex flex-wrap items-end gap-x-6 gap-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                                Phòng ban
                            </span>
                            <DepartmentSelect
                                value={filters.department}
                                onChange={(_name, val) => setFilter("department", val)}
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                                Trạng thái
                            </span>
                            <div className="flex gap-1.5 flex-wrap">
                                {STATUS_OPTIONS.map((o) => (
                                    <button
                                        key={o.value}
                                        onClick={() => setFilter("status", o.value)}
                                        className={`h-7 px-3 rounded-full text-[11px] font-medium border transition-all ${
                                            filters.status === o.value
                                                ? "bg-indigo-600 border-indigo-600 text-white"
                                                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-600"
                                        }`}
                                    >
                                        {o.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                                Loại hình
                            </span>
                            <div className="flex gap-1.5 flex-wrap">
                                {TYPE_OPTIONS.map((o) => (
                                    <button
                                        key={o.value}
                                        onClick={() => setFilter("employmentType", o.value)}
                                        className={`h-7 px-3 rounded-full text-[11px] font-medium border transition-all ${
                                            filters.employmentType === o.value
                                                ? "bg-indigo-600 border-indigo-600 text-white"
                                                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-600"
                                        }`}
                                    >
                                        {o.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm dark:shadow-none">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                                {[
                                    "Mã nhân viên",
                                    "Nhân viên",
                                    "Chức vụ",
                                    "Phòng ban",
                                    "Điện thoại",
                                    "Trạng thái",
                                    "Hành động",
                                ].map((h) => (
                                    <th
                                        key={h}
                                        className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 whitespace-nowrap"
                                    >
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && <TableSkeleton rows={Math.min(filters.limit, 5)} columns={8} />}

                            {error && (
                                <tr>
                                    <td colSpan={8} className="py-16 text-center">
                                        <ErrorState error={error} onRetry={() => refetch()} />
                                    </td>
                                </tr>
                            )}

                            {!error && !isLoading && employees.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="py-16 text-center">
                                        <EmptyState
                                            title="Không tìm thấy nhân viên phù hợp"
                                            action={activeCount > 0 ? resetFilters : undefined}
                                            actionLabel={activeCount > 0 ? "Xoá bộ lọc" : undefined}
                                        />
                                    </td>
                                </tr>
                            )}

                            {!error && !isLoading && employees.map((emp) => (
                                <EmployeeRow key={emp._id} employee={emp} />
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    page={page}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    limit={filters.limit}
                    onPageChange={setPage}
                    isLoading={isLoading || isFetching}
                />
            </div>
        </div>
    );
}
