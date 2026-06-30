import { cn } from "@/lib/utils";
import { STATUS_LABELS, STATUS_STYLES } from "@/utils/constants";

export default function StatusBadge({ status }) {
    const style = STATUS_STYLES[status];

    if (!style) return null;

    return (
        <span
            className={cn(
                "inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold rounded-full border transition-all",
                style.wrapper
            )}
        >
            <span className={cn("w-2 h-2 rounded-full", style.dot)} />
            {STATUS_LABELS[status]}
        </span>
    );
}