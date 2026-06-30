import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import Button from "./Button";

export default function ErrorState({
    error,
    message = "Đã xảy ra lỗi",
    onRetry,
    fullScreen = false,
    className = "",
}) {
    const content = (
        <div className={`flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400 ${className}`}>
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
            <p className="text-sm">{error?.message || message}</p>
            {onRetry && (
                <Button onClick={onRetry} className="text-xs text-indigo-500 hover:underline">
                    Thử lại
                </Button>
            )}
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
