import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ProjectRow from "./ProjectRow";
import FilterPanel from "./FilterPanel";
import Pagination from "./Pagination";
import { useExportExcel } from "@/features/projects/hooks/useExportExcel";
import { faDownload, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const COLUMNS = ["Mã dự án", "Tên dự án", "Giai đoạn", "Ngân sách", "Vị trí", "Trạng thái", "Hành động"];

export default function ProjectTable({
    data = [],
    isLoading,
    managers = [],
    page = 1,
    limit = 10,
    totalPages = 1,
    totalResults = 0,
}) {
    const { exportExcel, isExporting } = useExportExcel({ data, page, limit });

    return (
        <Card className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors duration-300">

            <Card.Header>
                <Card.Title className="text-slate-900 dark:text-white">
                    Danh sách dự án
                </Card.Title>

                <div className="flex items-center gap-2">
                    <FilterPanel managers={managers} />

                    <Button
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                        onClick={exportExcel}
                        disabled={isExporting || isLoading || data.length === 0}
                    >
                        <FontAwesomeIcon
                            icon={isExporting ? faSpinner : faDownload}
                            spin={isExporting}
                            className="mr-2"
                        />
                        {isExporting ? "Đang xuất…" : "Export"}
                    </Button>
                </div>
            </Card.Header>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">

                    <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800/60">
                            {COLUMNS.map((col) => (
                                <th
                                    key={col}
                                    className="px-6 py-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider"
                                >
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {isLoading ? (
                            <tr>
                                <td colSpan={COLUMNS.length}
                                    className="px-6 py-12 text-center text-slate-500">
                                    <FontAwesomeIcon icon={faSpinner} spin className="text-2xl" />
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={COLUMNS.length}
                                    className="px-6 py-12 text-center text-sm italic text-slate-500 dark:text-slate-400">
                                    Không có dự án nào.
                                </td>
                            </tr>
                        ) : (
                            data.map((project) => (
                                <ProjectRow key={project.id} project={project} />
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800">
                <Pagination
                    page={page}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    limit={limit}
                />
            </div>

        </Card>
    );
}