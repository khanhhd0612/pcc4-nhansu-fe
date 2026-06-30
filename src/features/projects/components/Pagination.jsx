import { useNavigate, useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

function buildPageRange(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    const delta = 1;
    const range = [];

    for (let i = Math.max(2, current - delta); i <= Math.min(total - 1, current + delta); i++) {
        range.push(i);
    }

    const withEllipsis = [1];
    if (range[0] > 2) withEllipsis.push("...");
    withEllipsis.push(...range);
    if (range[range.length - 1] < total - 1) withEllipsis.push("...");
    withEllipsis.push(total);

    return withEllipsis;
}

export default function Pagination({ page, totalPages, totalResults, limit }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    if (!totalPages || totalPages <= 1) return null;

    const goTo = (p) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", p);
        navigate(`/projects?${params.toString()}`);
    };

    const pages = buildPageRange(page, totalPages);
    const from = (page - 1) * limit + 1;
    const to = Math.min(page * limit, totalResults);

    return (
        <div className="flex items-center justify-between gap-4">

            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Hiển thị {from}–{to} / {totalResults} mục
            </p>

            <div className="flex items-center gap-1">

                <NavButton onClick={() => goTo(page - 1)} disabled={page <= 1} label="Previous">
                    <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                </NavButton>

                {pages.map((p, i) =>
                    p === "..." ? (
                        <span
                            key={`ellipsis-${i}`}
                            className="w-8 text-center text-sm text-slate-400 dark:text-slate-500 select-none"
                        >
                            …
                        </span>
                    ) : (
                        <PageButton
                            key={p}
                            page={p}
                            active={p === page}
                            onClick={() => goTo(p)}
                        />
                    )
                )}

                <NavButton onClick={() => goTo(page + 1)} disabled={page >= totalPages} label="Next">
                    <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                </NavButton>

            </div>
        </div>
    );
}

function PageButton({ page, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`
                min-w-8 h-8 px-2 rounded-lg text-sm font-medium
                transition-colors duration-150
                focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                ${active
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }
            `}
        >
            {page}
        </button>
    );
}

function NavButton({ onClick, disabled, label, children }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            className="
                w-8 h-8 flex items-center justify-center rounded-lg
                text-slate-500 dark:text-slate-400
                hover:bg-slate-100 dark:hover:bg-slate-800
                disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent
                dark:disabled:hover:bg-transparent
                transition-colors duration-150
                focus:outline-none focus:ring-2 focus:ring-indigo-500/40
            "
        >
            {children}
        </button>
    );
}