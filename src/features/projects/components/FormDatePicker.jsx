import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { forwardRef } from "react";

const CustomInput = forwardRef(function CustomInput(
    { value, onClick, placeholder, placeholderText, error },
    ref
) {
    // react-datepicker inject `value` (formatted string) khi đã chọn ngày
    // `placeholderText` được inject tự động khi chưa chọn
    const displayPlaceholder = placeholderText || placeholder || "DD/MM/YYYY";
    const hasValue = !!value;

    return (
        <button
            type="button"
            ref={ref}
            onClick={onClick}
            className={[
                "w-full flex items-center justify-between gap-2",
                "px-3 py-2 text-sm rounded-lg text-left",
                "bg-white dark:bg-slate-800",
                "border transition-colors duration-150",
                "focus:outline-none focus:ring-2",
                error
                    ? "border-red-400 dark:border-red-500 focus:ring-red-400/40"
                    : "border-slate-200 dark:border-slate-700 focus:ring-indigo-500/40 focus:border-indigo-500",
            ].join(" ")}
        >
            <span className={hasValue
                ? "text-slate-900 dark:text-white"
                : "text-slate-400 dark:text-slate-500"
            }>
                {hasValue ? value : displayPlaceholder}
            </span>
            <FontAwesomeIcon
                icon={faCalendarDays}
                className="text-slate-400 dark:text-slate-500 text-xs flex-shrink-0"
            />
        </button>
    );
});

export function FormDatePicker({
    name,
    value,
    onChange,
    error,
    placeholder = "DD/MM/YYYY",
    minDate,
    maxDate,
}) {
    const toDate = (str) => {
        if (!str) return null;
        const d = new Date(str + "T00:00:00");
        return isNaN(d.getTime()) ? null : d;
    };

    const toString = (date) => {
        if (!date) return "";
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const d = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    };

    return (
        <DatePicker
            selected={toDate(value)}
            onChange={(date) => onChange(name, toString(date))}
            customInput={<CustomInput placeholder={placeholder} error={error} />}
            placeholderText={placeholder}
            dateFormat="dd/MM/yyyy"
            minDate={toDate(minDate)}
            maxDate={toDate(maxDate)}
            showMonthDropdown
            showYearDropdown
            dropdownMode="select"
            popperPlacement="bottom-start"
            popperProps={{ strategy: "fixed" }}
            wrapperClassName="w-full"
        />
    );
}