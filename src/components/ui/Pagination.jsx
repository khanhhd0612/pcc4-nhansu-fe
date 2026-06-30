import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Pagination({
    page,
    totalPages,
    totalResults,
    limit,
    onPageChange,
    isLoading = false,
    className = "",
}) {
    if (totalPages <= 1 && totalResults <= limit) return null;

    const from = totalResults === 0 ? 0 : (page - 1) * limit + 1;
    const to = Math.min(page * limit, totalResults);

    const getVisiblePages = () => {
        const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
        return pages
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
            .reduce((acc, p, i, arr) => {
                if (i > 0 && p - arr[i - 1] > 1) acc.push("...");
                acc.push(p);
                return acc;
            }, []);
    };

    return (
        <div className={`flex items-center justify-between gap-4 px-4 py-3 border-t border-slate-100 dark:border-slate-800 ${className}`}>
            <p className="text-xs text-slate-400 dark:text-slate-500">
                {totalResults === 0 ? (
                    "Không có dữ liệu"
                ) : (
                    <>
                        Hiển thị{" "}
                        <span className="font-medium text-slate-600 dark:text-slate-300">{from}–{to}</span>
                        {" "}/ {totalResults}
                    </>
                )}
            </p>

            {totalPages > 1 && (
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => onPageChange(Math.max(1, page - 1))}
                        disabled={page === 1 || isLoading}
                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        <FontAwesomeIcon icon={faChevronLeft} className="text-[10px]" />
                    </button>

                    {getVisiblePages().map((p, i) =>
                        p === "..." ? (
                            <span key={`dots-${i}`} className="px-1 text-xs text-slate-400">
                                …
                            </span>
                        ) : (
                            <button
                                key={p}
                                onClick={() => onPageChange(p)}
                                disabled={isLoading}
                                className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                                    page === p
                                        ? "bg-indigo-600 text-white"
                                        : "border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                                }`}
                            >
                                {p}
                            </button>
                        )
                    )}

                    <button
                        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
                        disabled={page === totalPages || isLoading}
                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
                    </button>
                </div>
            )}
        </div>
    );
}
