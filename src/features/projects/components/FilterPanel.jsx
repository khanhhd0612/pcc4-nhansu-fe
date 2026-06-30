import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFilter,
    faXmark,
    faChevronDown,
    faMagnifyingGlass,
    faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";


const STATUS_OPTIONS = [
    { value: "", label: "Tất cả trạng thái" },
    { value: "planning", label: "Lên kế hoạch" },
    { value: "in_progress", label: "Đang thực hiện" },
    { value: "completed", label: "Hoàn thành" },
    { value: "paused", label: "Tạm dừng" },
    { value: "cancelled", label: "Đã huỷ" },
];

const SORT_OPTIONS = [
    { value: "createdAt:desc", label: "Mới nhất" },
    { value: "createdAt:asc", label: "Cũ nhất" },
    { value: "name:asc", label: "Tên A -> Z" },
    { value: "name:desc", label: "Tên Z -> A" },
    { value: "budget:desc", label: "Ngân sách cao nhất" },
    { value: "budget:asc", label: "Ngân sách thấp nhất" },
];

const LIMIT_OPTIONS = [10, 20, 50];

function buildQuery(params) {
    const q = new URLSearchParams();
    q.set("page", params.page ?? 1);
    q.set("limit", params.limit ?? 10);
    q.set("status", params.status ?? "");
    q.set("keyword", params.keyword ?? "");
    q.set("sortBy", params.sortBy ?? "createdAt:desc");
    if (params.managerId) q.set("managerId", params.managerId);
    return q.toString();
}

function Select({ value, onChange, options, className = "" }) {
    return (
        <div className={`relative ${className}`}>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="
                    w-full appearance-none
                    bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700
                    text-slate-800 dark:text-slate-100
                    text-sm rounded-lg
                    pl-3 pr-8 py-2
                    focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                    focus:border-indigo-500
                    transition-colors duration-150
                    cursor-pointer
                "
            >
                {options.map((o) => (
                    <option key={o.value} value={o.value}>
                        {o.label}
                    </option>
                ))}
            </select>
            <FontAwesomeIcon
                icon={faChevronDown}
                className="
                    pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2
                    text-slate-400 dark:text-slate-500 text-xs
                "
            />
        </div>
    );
}
export default function FilterPanel({ managers = [], onApply, className = "" }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [open, setOpen] = useState(false);
    const [keyword, setKeyword] = useState(searchParams.get("keyword") ?? "");
    const [status, setStatus] = useState(searchParams.get("status") ?? "");
    const [sortBy, setSortBy] = useState(searchParams.get("sortBy") ?? "createdAt:desc");
    const [limit, setLimit] = useState(Number(searchParams.get("limit")) || 10);
    const [managerId, setManagerId] = useState(searchParams.get("managerId") ?? "");

    const activeCount = [
        keyword,
        status,
        sortBy !== "createdAt:desc",
        limit !== 10,
        managerId,
    ].filter(Boolean).length;

    const apply = useCallback(() => {
        const qs = buildQuery({ page: 1, limit, status, keyword, sortBy, managerId });
        navigate(`/projects?${qs}`);
        onApply?.(qs);
        setOpen(false);
    }, [keyword, status, sortBy, limit, managerId, navigate, onApply]);

    const reset = useCallback(() => {
        const qs = buildQuery({
            page: 1,
            limit: 10,
            status: "",
            keyword: "",
            sortBy: "createdAt:desc",
            managerId: "",
        });

        navigate(`/projects?${qs}`);
        onApply?.(qs);
        setOpen(false);
    }, [navigate, onApply]);

    useEffect(() => {
        if (!open) return;
        const handler = (e) => { if (e.key === "Enter") apply(); };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, apply]);

    useEffect(() => {
        setKeyword(searchParams.get("keyword") ?? "");
        setStatus(searchParams.get("status") ?? "");
        setSortBy(searchParams.get("sortBy") ?? "createdAt:desc");
        setLimit(Number(searchParams.get("limit")) || 10);
        setManagerId(searchParams.get("managerId") ?? "");
    }, [searchParams]);

    return (
        <div className={`relative ${className}`}>

            <Button
                onClick={() => setOpen((v) => !v)}
            >
                <FontAwesomeIcon icon={faFilter} className="text-xs" />
                Filter
                {activeCount > 0 && (
                    <span className="
                        inline-flex items-center justify-center
                        h-4 min-w-4 px-1 rounded-full
                        bg-indigo-500 text-white text-[10px] font-bold leading-none
                    ">
                        {activeCount}
                    </span>
                )}
            </Button>

            {open && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpen(false)}
                    />

                    <div className="
                        absolute right-0 top-full mt-2 z-20
                        w-80
                        bg-white dark:bg-slate-900
                        border border-slate-200 dark:border-slate-700
                        rounded-xl shadow-xl shadow-black/10
                        dark:shadow-black/40
                        p-4
                        animate-in fade-in slide-in-from-top-2 duration-150
                    ">

                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                                Bộ lọc dự án
                            </span>
                            <button
                                onClick={() => setOpen(false)}
                                className="
                                    text-slate-400 hover:text-slate-600
                                    dark:hover:text-slate-200
                                    transition-colors p-1 rounded
                                "
                            >
                                <FontAwesomeIcon icon={faXmark} />
                            </button>
                        </div>

                        <div className="space-y-3">

                            <div>
                                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                                    Từ khoá
                                </label>
                                <div className="relative">
                                    <FontAwesomeIcon
                                        icon={faMagnifyingGlass}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none"
                                    />
                                    <input
                                        type="text"
                                        value={keyword}
                                        onChange={(e) => setKeyword(e.target.value)}
                                        placeholder="Tên dự án, mã dự án…"
                                        className="
                                            w-full pl-8 pr-3 py-2 text-sm rounded-lg
                                            bg-white dark:bg-slate-800
                                            border border-slate-200 dark:border-slate-700
                                            text-slate-800 dark:text-slate-100
                                            placeholder:text-slate-400 dark:placeholder:text-slate-500
                                            focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                                            focus:border-indigo-500
                                            transition-colors
                                        "
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                                    Trạng thái
                                </label>
                                <Select
                                    value={status}
                                    onChange={setStatus}
                                    options={STATUS_OPTIONS}
                                />
                            </div>

                            {managers.length > 0 && (
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                                        Người quản lý
                                    </label>
                                    <Select
                                        value={managerId}
                                        onChange={setManagerId}
                                        options={[
                                            { value: "", label: "Tất cả" },
                                            ...managers.map((m) => ({ value: m.id, label: m.name })),
                                        ]}
                                    />
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                                        Sắp xếp
                                    </label>
                                    <Select
                                        value={sortBy}
                                        onChange={setSortBy}
                                        options={SORT_OPTIONS}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                                        Hiển thị
                                    </label>
                                    <Select
                                        value={limit}
                                        onChange={(v) => setLimit(Number(v))}
                                        options={LIMIT_OPTIONS.map((n) => ({ value: n, label: `${n} mục` }))}
                                    />
                                </div>
                            </div>

                        </div>

                        <div className="my-4 border-t border-slate-100 dark:border-slate-800" />

                        <div className="flex items-center justify-between gap-2">
                            <button
                                onClick={reset}
                                className="
                                    inline-flex items-center gap-1.5
                                    text-xs text-slate-500 dark:text-slate-400
                                    hover:text-slate-700 dark:hover:text-slate-200
                                    transition-colors
                                "
                            >
                                <FontAwesomeIcon icon={faRotateLeft} className="text-[10px]" />
                                Đặt lại
                            </button>

                            <button
                                onClick={apply}
                                className="
                                    px-4 py-1.5 rounded-lg text-sm font-semibold
                                    bg-indigo-600 hover:bg-indigo-500
                                    text-white
                                    transition-colors duration-150
                                    focus:outline-none focus:ring-2 focus:ring-indigo-500/50
                                "
                            >
                                Áp dụng
                            </button>
                        </div>

                    </div>
                </>
            )}
        </div>
    );
}