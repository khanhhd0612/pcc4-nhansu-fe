import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faSearch,
    faSpinner,
    faXmark,
    faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { employeeService } from "@/api/employeeService";

export function EmployeeDropdown({ value, onChange }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [fetchError, setFetchError] = useState("");

    const debounceRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            setOpen(false);
            return;
        }
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchEmployees(query.trim()), 400);
        return () => clearTimeout(debounceRef.current);
    }, [query]);

    const fetchEmployees = async (code) => {
        setLoading(true);
        setFetchError("");
        try {
            const res = await employeeService.getAll({
                employeeCode:code
            })
            if (!res.success) throw new Error("API error");
            setResults(res.data.results);
            setOpen(true);
        } catch {
            setFetchError("Không thể tải danh sách nhân viên");
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = (emp) => {
        setSelected(emp);
        setQuery(emp.employeeCode);
        setOpen(false);
        onChange("projectManager", emp._id);
    };

    const handleClear = () => {
        setSelected(null);
        setQuery("");
        setResults([]);
        setFetchError("");
        onChange("projectManager", "");
    };

    return (
        <div ref={containerRef} className="relative">

            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-sm">
                    {loading
                        ? <FontAwesomeIcon icon={faSpinner} spin className="text-indigo-500" />
                        : <FontAwesomeIcon icon={faSearch} />
                    }
                </span>

                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        if (selected) setSelected(null);
                    }}
                    onFocus={() => results.length > 0 && setOpen(true)}
                    placeholder="Nhập mã nhân viên VD: NV-001"
                    className="
                        w-full pl-9 pr-8 py-2 rounded-lg text-sm
                        border border-slate-200 dark:border-slate-700
                        bg-white dark:bg-slate-800
                        text-slate-900 dark:text-slate-100
                        placeholder-slate-400 dark:placeholder-slate-500
                        focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                        transition-colors
                    "
                />

                {(query || selected) && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2
                            text-slate-400 hover:text-slate-600 dark:hover:text-slate-200
                            transition-colors"
                    >
                        <FontAwesomeIcon icon={faXmark} className="text-xs" />
                    </button>
                )}
            </div>

            {selected && (
                <div className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-lg
                    bg-indigo-50 dark:bg-indigo-900/20
                    border border-indigo-200 dark:border-indigo-700">
                    <EmployeeAvatar employee={selected} />
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {selected.fullName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {selected.employeeCode}
                            {selected.position ? ` · ${selected.position}` : ""}
                        </p>
                    </div>
                </div>
            )}

            {fetchError && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500">
                    <FontAwesomeIcon icon={faCircleExclamation} />
                    {fetchError}
                </p>
            )}

            {open && results.length > 0 && (
                <ul className="
                    absolute z-50 left-0 right-0 mt-1
                    bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700
                    rounded-xl shadow-xl overflow-hidden
                    max-h-56 overflow-y-auto
                ">
                    {results.map((emp) => (
                        <li key={emp._id}>
                            <button
                                type="button"
                                onMouseDown={() => handleSelect(emp)}
                                className="
                                    w-full flex items-center gap-3 px-3 py-2.5 text-left
                                    hover:bg-indigo-50 dark:hover:bg-indigo-900/20
                                    transition-colors
                                "
                            >
                                <EmployeeAvatar employee={emp} />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                                        {emp.fullName}
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                        {emp.employeeCode}
                                        {emp.position ? ` · ${emp.position}` : ""}
                                    </p>
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {open && !loading && results.length === 0 && query.trim() && (
                <div className="
                    absolute z-50 left-0 right-0 mt-1
                    bg-white dark:bg-slate-800
                    border border-slate-200 dark:border-slate-700
                    rounded-xl shadow-xl px-4 py-3
                    text-sm text-slate-500 dark:text-slate-400
                ">
                    Không tìm thấy nhân viên &ldquo;{query}&rdquo;
                </div>
            )}
        </div>
    );
}

function EmployeeAvatar({ employee }) {
    if (employee.avatarUrl) {
        return (
            <img
                src={employee.avatarUrl}
                alt={employee.fullName}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
        );
    }
    const initials = (employee.fullName ?? "?")
        .split(" ")
        .slice(-2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

    return (
        <div className="
            w-8 h-8 rounded-full flex-shrink-0
            bg-indigo-100 dark:bg-indigo-800
            text-indigo-600 dark:text-indigo-300
            flex items-center justify-center
            text-xs font-bold
        ">
            {initials}
        </div>
    );
}