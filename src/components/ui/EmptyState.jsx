import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Button from "./Button";

export default function EmptyState({
    icon = faMagnifyingGlass,
    title = "Không có dữ liệu",
    description,
    action,
    actionLabel = "Thêm mới",
    fullScreen = false,
    className = "",
}) {
    const content = (
        <div className={`flex flex-col items-center justify-center gap-3 text-slate-400 dark:text-slate-500 ${className}`}>
            <FontAwesomeIcon icon={icon} className="text-3xl" />
            <p className="text-sm">{title}</p>
            {description && <p className="text-xs max-w-xs text-center">{description}</p>}
            {action && (
                <Button onClick={action} className="mt-2 text-xs text-indigo-500 hover:underline">
                    {actionLabel}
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
