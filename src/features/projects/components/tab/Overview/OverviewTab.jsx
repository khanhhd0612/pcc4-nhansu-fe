import {
    faLocationDot, faPhone, faEnvelope, faUser,
    faCalendarDays, faClock, faMoneyBill, faHashtag, faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import { formatCurrency, formatDate } from "@/utils/format";
import SectionCard from "../../SectionCard";
import InfoRow from "../../InfoRow";
import ProjectMap from "../../ProjectMap";

export default function OverviewTab({ project, dark, budgetUsedPct }) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 flex flex-col gap-4">
                <SectionCard title="Thông tin dự án" icon={faHashtag}>
                    <InfoRow icon={faHashtag} label="Mã dự án" value={project.projectCode} mono />
                    <InfoRow icon={faCalendarDays} label="Ngày bắt đầu" value={formatDate(project.startDate)} />
                    <InfoRow icon={faCalendarDays} label="Ngày kết thúc" value={formatDate(project.endDate)} />
                    <InfoRow icon={faClock} label="Thời lượng" value={project.estimatedDuration ? `${project.estimatedDuration} tháng` : null} />
                    <InfoRow icon={faUser} label="Tạo bởi" value={project.createdBy?.name} />
                    <InfoRow icon={faEnvelope} label="Email người tạo" value={project.createdBy?.email} />
                    <InfoRow icon={faClock} label="Ngày tạo" value={formatDate(project.createdAt)} />
                    <InfoRow icon={faClock} label="Cập nhật lần cuối" value={formatDate(project.updatedAt)} />
                </SectionCard>

                <SectionCard title="Địa điểm thi công" icon={faLocationDot}>
                    <InfoRow icon={faLocationDot} label="Địa chỉ" value={project.location?.address} />
                    <InfoRow icon={faLocationDot} label="Quận/Huyện" value={project.location?.district} />
                    <InfoRow icon={faLocationDot} label="Thành phố" value={project.location?.city} />
                    {project.location?.coordinates?.lat && (
                        <ProjectMap
                            lat={project.location.coordinates.lat}
                            lng={project.location.coordinates.lng}
                            label={[project.location.address, project.location.district, project.location.city].filter(Boolean).join(", ")}
                            dark={dark}
                        />
                    )}
                </SectionCard>
            </div>

            <div className="flex flex-col gap-4">
                <SectionCard title="Khách hàng" icon={faBuilding}>
                    <InfoRow icon={faBuilding} label="Tên công ty" value={project.client?.name} />
                    <InfoRow icon={faUser} label="Người liên hệ" value={project.client?.contactPerson} />
                    <InfoRow icon={faPhone} label="Điện thoại" value={project.client?.phone} />
                    <InfoRow icon={faEnvelope} label="Email" value={project.client?.email} />
                </SectionCard>

                <SectionCard title="Ngân sách" icon={faMoneyBill}>
                    <InfoRow icon={faMoneyBill} label="Dự kiến" value={formatCurrency(project.budget?.estimatedBudget)} />
                    <InfoRow icon={faMoneyBill} label="Được duyệt" value={formatCurrency(project.budget?.approvedBudget)} />
                    <InfoRow icon={faMoneyBill} label="Thực tế" value={formatCurrency(project.budget?.actualExpense)} />
                    <InfoRow icon={faMoneyBill} label="Đơn vị" value={project.budget?.currency} />
                    <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-[11px]">
                            <span className="text-slate-500 dark:text-slate-400">Dự kiến</span>
                            <span className="text-blue-600 dark:text-blue-400 font-medium">100%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full w-full bg-blue-500 rounded-full" />
                        </div>
                        <div className="flex justify-between text-[11px]">
                            <span className="text-slate-500 dark:text-slate-400">Thực tế</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-medium">{budgetUsedPct}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${budgetUsedPct}%` }} />
                        </div>
                    </div>
                </SectionCard>
            </div>
        </div>
    );
}