import { cn } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Card({ children, className, ...props }) {
    return (
        <div
            className={cn(
                `
                bg-white dark:bg-slate-900
                border border-slate-200 dark:border-slate-800
                rounded-xl
                shadow-sm dark:shadow-none
                transition-colors duration-300
                `,
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

Card.Header = function CardHeader({ children, className }) {
    return (
        <div
            className={cn(
                `
                px-6 py-4
                border-b border-slate-200 dark:border-slate-800
                flex items-center justify-between
                transition-colors duration-300
                `,
                className
            )}
        >
            {children}
        </div>
    );
};

Card.Title = function CardTitle({ children, icon, className }) {
    return (
        <h3
            className={cn(
                "font-bold text-slate-900 dark:text-white flex items-center gap-2",
                className
            )}
        >
            {icon && <FontAwesomeIcon icon={icon} className="text-primary" />}
            {children}
        </h3>
    );
};

Card.Body = function CardBody({ children, className }) {
    return (
        <div className={cn("p-6", className)}>
            {children}
        </div>
    );
};