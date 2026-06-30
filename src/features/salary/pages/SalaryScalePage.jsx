import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPlus,
    faSpinner,
    faMagnifyingGlass,
    faToggleOn,
    faToggleOff,
    faPenToSquare,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import SectionCard from "@/features/projects/components/SectionCard";
import Button from "@/components/ui/Button";
import { salaryScaleService } from "@/api/salaryScaleService";
import CreateModal from "../components/modal/CreateModal";
import UpdateModal from "../components/modal/UpdateModal";
import LoadingState, { TableSkeleton } from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";

const LIMIT = 10;

export default function SalaryScalePage() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [showCreate, setShowCreate] = useState(false);
    const [editing, setEditing] = useState(null);

    const queryClient = useQueryClient();

    const { data, isLoading, error, isFetching, refetch } = useQuery({
        queryKey: ["salary-scales", "list", { page, limit: LIMIT, search }],
        queryFn: () =>
            salaryScaleService.getAll({
                page,
                limit: LIMIT,
                ...(search.trim() && { search: search.trim() }),
            }),
        select: (res) => res.data,
        keepPreviousData: true,
    });

    const scales = data?.results ?? [];
    const totalResults = data?.totalResults ?? 0;
    const totalPages = data?.totalPages ?? 1;

    const toggleMutation = useMutation({
        mutationFn: ({ scale, isActive }) => salaryScaleService.toggleActive(scale._id, isActive),
        onSuccess: (res, { scale }) => {
            if (res.success) {
                toast.success(scale.isActive ? "Đã tắt bảng lương." : "Đã bật bảng lương.");
                refetch();
            } else {
                toast.error(res.message ?? "Thất bại.");
            }
        },
        onError: () => {
            toast.error("Có lỗi xảy ra.");
        },
    });

    const handleToggle = (scale) => {
        toggleMutation.mutate({ scale, isActive: !scale.isActive });
    };

    const from = totalResults === 0 ? 0 : (page - 1) * LIMIT + 1;
    const to = Math.min(page * LIMIT, totalResults);

    return (
        <div className="pb-16 text-slate-800 dark:text-slate-100">
            <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Bảng lương
                    </h1>
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                        {totalResults > 0
                            ? `${totalResults} bảng lương trong hệ thống`
                            : "Quản lý các bảng lương áp dụng"}
                    </p>
                </div>
                <Button onClick={() => setShowCreate(true)}>
                    <FontAwesomeIcon icon={faPlus} className="text-xs" />
                    Thêm bảng lương
                </Button>
            </div>

            <div className="mb-4">
                <div className="relative max-w-sm">
                    <FontAwesomeIcon
                        icon={faMagnifyingGlass}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none"
                    />
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        placeholder="Tìm theo tên hoặc mã…"
                        className="w-full h-9 pl-8 pr-3 rounded-lg text-sm border outline-none transition-all bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                    />
                    {search && (
                        <button
                            onClick={() => {
                                setSearch("");
                                setPage(1);
                            }}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                            <FontAwesomeIcon icon={faXmark} className="text-xs" />
                        </button>
                    )}
                </div>
            </div>

            <SectionCard title="Danh sách bảng lương" icon={faSpinner}>
                <div className="overflow-x-auto -mx-5 px-5">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800">
                                {["Mã", "Tên bảng lương", "Mô tả", "Trạng thái", "Ngày tạo", "Hành động"].map((h) => (
                                    <th
                                        key={h}
                                        className="pb-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 whitespace-nowrap pr-4"
                                    >
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && <TableSkeleton rows={4} columns={6} />}

                            {error && (
                                <tr>
                                    <td colSpan={6} className="py-14 text-center">
                                        <ErrorState error={error} onRetry={refetch} />
                                    </td>
                                </tr>
                            )}

                            {!error && !isLoading && scales.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-14 text-center">
                                        <EmptyState title="Không tìm thấy bảng lương" />
                                    </td>
                                </tr>
                            )}

                            {!error &&
                                !isLoading &&
                                scales.map((scale) => (
                                    <tr
                                        key={scale._id}
                                        className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                                    >
                                        <td className="py-3.5 pr-4">{scale.code}</td>
                                        <td className="py-3.5 pr-4">
                                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                                                {scale.name}
                                            </p>
                                        </td>
                                        <td className="py-3.5 pr-4 max-w-xs">
                                            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                                                {scale.description || "—"}
                                            </p>
                                        </td>
                                        <td className="py-3.5 pr-4">
                                            <Button
                                                onClick={() => handleToggle(scale)}
                                                disabled={toggleMutation.isPending}
                                                title={scale.isActive ? "Tắt bảng lương" : "Bật bảng lương"}
                                            >
                                                {toggleMutation.isPending ? (
                                                    <FontAwesomeIcon icon={faSpinner} spin className="text-xs" />
                                                ) : (
                                                    <FontAwesomeIcon
                                                        icon={scale.isActive ? faToggleOn : faToggleOff}
                                                        className={`text-base ${scale.isActive ? "text-emerald-500" : "text-slate-400"}`}
                                                    />
                                                )}
                                                {scale.isActive ? "Đang bật" : "Đã tắt"}
                                            </Button>
                                        </td>
                                        <td className="py-3.5 pr-4 whitespace-nowrap">
                                            <p className="text-xs text-slate-400 dark:text-slate-500">
                                                {new Date(scale.createdAt).toLocaleDateString("vi-VN")}
                                            </p>
                                        </td>
                                        <td className="py-3.5">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => setEditing(scale)}
                                                    title="Chỉnh sửa"
                                                    className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-indigo-300 hover:text-indigo-500 dark:hover:border-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                                >
                                                    <FontAwesomeIcon icon={faPenToSquare} className="text-xs" />
                                                </button>

                                                <Link to={`/salary-scales/${scale._id}/salary-groups`}>
                                                    <Button>Chi tiết</Button>
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    page={page}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    limit={LIMIT}
                    onPageChange={setPage}
                    isLoading={isLoading || isFetching}
                />
            </SectionCard>

            {showCreate && (
                <CreateModal onClose={() => setShowCreate(false)} onSuccess={refetch} />
            )}

            {editing && (
                <UpdateModal
                    scale={editing}
                    onClose={() => setEditing(null)}
                    onSuccess={refetch}
                />
            )}
        </div>
    );
}
