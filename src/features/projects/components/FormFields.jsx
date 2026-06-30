const baseInput = `
    w-full px-3 py-2 text-sm rounded-lg
    bg-white dark:bg-slate-800
    border border-slate-200 dark:border-slate-700
    text-slate-900 dark:text-white
    placeholder:text-slate-400 dark:placeholder:text-slate-500
    focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500
    transition-colors duration-150
`;

const errorInput = `border-red-400 dark:border-red-500 focus:ring-red-400/40 focus:border-red-400`;

export function FormField({ label, error, required, children, className = "" }) {
    return (
        <div className={`flex flex-col gap-1 ${className}`} data-error={!!error}>
            {label && (
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                    {label}
                    {required && <span className="text-red-500 ml-0.5">*</span>}
                </label>
            )}
            {children}
            {error && (
                <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{error}</p>
            )}
        </div>
    );
}

export function FormInput({ name, value, onChange, onBlur, error, placeholder, type = "text", ...rest }) {
    return (
        <input
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(name, e.target.value)}
            onBlur={(e) => onBlur?.(name, e.target.value)}
            className={`${baseInput} ${error ? errorInput : ""}`}
            {...rest}
        />
    );
}

export function FormTextarea({ name, value, onChange, onBlur, error, placeholder, rows = 3 }) {
    return (
        <textarea
            value={value}
            rows={rows}
            placeholder={placeholder}
            onChange={(e) => onChange(name, e.target.value)}
            onBlur={(e) => onBlur?.(name, e.target.value)}
            className={`${baseInput} resize-none ${error ? errorInput : ""}`}
        />
    );
}

export function FormSelect({ name, value, onChange, options, error, disabled = false }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            disabled={disabled}
            className={`${baseInput} appearance-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${error ? errorInput : ""}`}
        >
            {options.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
            ))}
        </select>
    );
}

export function SectionHeader({ icon, title, description }) {
    return (
        <div className="flex items-start gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-indigo-600 dark:text-indigo-400 text-sm">{icon}</span>
            </div>
            <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">{title}</h3>
                {description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>
                )}
            </div>
        </div>
    );
}