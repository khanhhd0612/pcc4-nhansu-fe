import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPlus, faUsersGear } from "@fortawesome/free-solid-svg-icons";
import { formatDate } from "@/utils/format";
import Button from "@/components/ui/Button";
import SectionCard from "../../SectionCard";

export default function TeamTab({ project, onAdd, onRemove }) {
    return (
        <SectionCard
            title="Thành viên nhóm dự án"
            icon={faUsersGear}
            action={
                <Button onClick={onAdd} variant="blue">
                    <FontAwesomeIcon icon={faPlus} className="text-[10px]" /> Thêm thành viên
                </Button>
            }
        >
            {(!project.team || project.team.length === 0) ? (
                <p className="text-center text-sm text-slate-400 dark:text-slate-500 py-8">Chưa có thành viên nào.</p>
            ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {project.team.map((member) => (
                        <div key={member._id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                                {member.role?.charAt(0) || "?"}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{member?.employee?.fullName || ""}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
                            </div>
                            <div className="text-right shrink-0">
                                <p className="text-[11px] text-slate-400 dark:text-slate-500">Tham gia</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">{formatDate(member.joinDate)}</p>
                            </div>
                            <button
                                onClick={() => onRemove(member.employee.id)}
                                className="w-7 h-7 rounded-lg border border-red-100 dark:border-red-500/20 text-red-400 dark:text-red-400/60 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-500/40 flex items-center justify-center text-xs transition-colors shrink-0"
                            >
                                <FontAwesomeIcon icon={faTrash} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </SectionCard>
    );
}