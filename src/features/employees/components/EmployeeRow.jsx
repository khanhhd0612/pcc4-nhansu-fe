import { formatDate } from "@/utils/format";
import { faArrowUpRightFromSquare, faCircleCheck, faCircleXmark, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";

function StatusBadge({ status }) {
    return status === "active" ? (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium
            bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400
            border border-emerald-200 dark:border-emerald-500/30">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[9px]" />
            Đang làm việc
        </span>
    ) : (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium
            bg-slate-100 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400
            border border-slate-200 dark:border-slate-700">
            <FontAwesomeIcon icon={faCircleXmark} className="text-[9px]" />
            Đã nghỉ việc
        </span>
    );
}

export default function EmployeeRow({ employee }) {
    return (
        <tr className="group border-b border-slate-100 dark:border-slate-800
            hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
            <td className="px-4 py-3 text-xs font-mono text-slate-400 dark:text-slate-500">
                {employee.employeeCode}
            </td>
            <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                    <Avatar employee={employee} />
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {employee.fullName}
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                            {employee.employeeCode}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-4 py-3">
                <p className="text-sm text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                    {employee.position || "—"}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 truncate max-w-[180px] mt-0.5">
                    {employee.level || ""}
                </p>
            </td>
            <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                {employee.department?.departmentName ?? "—"}
            </td>
            <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <FontAwesomeIcon icon={faPhone} className="text-[10px]" />
                    {employee.phone || "—"}
                </div>
            </td>
            <td className="px-4 py-3">
                <StatusBadge status={employee.status} />
            </td>
            <td className="px-4 py-3 text-right">
                <Link to={`/employees/${employee._id}`}
                    className="
                        inline-flex items-center gap-1.5
                        px-3 py-1.5 rounded-lg text-xs font-medium
                        border border-slate-200 dark:border-slate-700
                        text-slate-600 dark:text-slate-300
                        hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600
                        dark:hover:bg-indigo-900/20 dark:hover:border-indigo-700 dark:hover:text-indigo-400
                        transition-colors duration-150
                    "
                >
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[10px]" />
                    Chi tiết
                </Link>
            </td>
        </tr>
    );
}