import { formatCurrency, formatDate } from "@/utils/format";
import Badge from "@/components/ui/Badge";
import { faArrowUpRightFromSquare, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

export default function ProjectRow({ project }) {
    return (
        <tr className="hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors">

            <td className="px-6 py-5">
                <span className="text-sm font-mo text-slate-900 dark:text-white bg-primary/10 px-2 py-1 rounded">
                    {project.projectCode}
                </span>
            </td>

            <td className="px-6 py-5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {project.projectName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {project.type}
                </p>
            </td>

            <td className="px-6 py-5">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                    {formatDate(project.startDate)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                    đến {formatDate(project.endDate)}
                </p>
            </td>

            <td className="px-6 py-5">
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {formatCurrency(project.budget.estimatedBudget)}
                </span>
            </td>

            <td className="px-6 py-5">
                <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon
                        icon={faLocationDot}
                        className="text-xs text-slate-500 dark:text-slate-400"
                    />
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                        {project.location.city}
                    </span>
                </div>
            </td>

            <td className="px-6 py-5">
                <Badge status={project.status} />
            </td>
            <td className="px-6 py-5">
                <Link to={`/projects/${project._id}`}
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