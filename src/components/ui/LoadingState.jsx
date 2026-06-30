import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

export default function LoadingState({
    className = "",
    size = "md",
    fullScreen = false,
    text = "Đang tải..."
}) {
    const sizeClasses = {
        sm: "text-lg",
        md: "text-3xl",
        lg: "text-5xl",
    };

    const content = (
        <div className={`flex flex-col items-center justify-center gap-3 text-slate-400 ${className}`}>
            <FontAwesomeIcon icon={faSpinner} spin className={`${sizeClasses[size]} text-primary`} />
            {text && <p className="text-sm">{text}</p>}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                {content}
            </div>
        );
    }

    return content;
}

export function TableSkeleton({ rows = 5, columns = 6 }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-slate-800 animate-pulse">
                    {Array.from({ length: columns }).map((_, j) => (
                        <td key={j} className="px-4 py-3.5">
                            <div className="h-3 rounded bg-slate-100 dark:bg-slate-800 w-full" />
                        </td>
                    ))}
                </tr>
            ))}
        </>
    );
}

export function CardSkeleton({ className = "" }) {
    return (
        <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 animate-pulse ${className}`}>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800" />
                <div className="flex-1 space-y-2">
                    <div className="h-3 rounded bg-slate-100 dark:bg-slate-800 w-1/3" />
                    <div className="h-4 rounded bg-slate-100 dark:bg-slate-800 w-1/2" />
                </div>
            </div>
        </div>
    );
}
