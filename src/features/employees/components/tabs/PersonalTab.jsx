import { formatDate } from "@/utils/format";
import { faBriefcase, faBuilding, faCakeCandles, faCalendarDays, faClock, faEnvelope, faHouse, faIdCard, faLocationDot, faPenToSquare, faPhone, faShield, faStar, faUser, faVenusMars } from "@fortawesome/free-solid-svg-icons";
import getDeptName from "../../utils";
import InfoRow from "@/features/projects/components/InfoRow";
import SectionCard from "@/features/projects/components/SectionCard";
import Button from "@/components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function PersonalTab({ emp }) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <SectionCard title="Thông tin cơ bản" icon={faUser}>
                <InfoRow icon={faVenusMars} label="Giới tính" value={emp.gender} />
                <InfoRow icon={faCakeCandles} label="Ngày sinh" value={formatDate(emp.dateOfBirth)} />
                <InfoRow icon={faHouse} label="Địa chỉ thường trú" value={emp.permanentAddress} />
                <InfoRow icon={faLocationDot} label="Quê quán" value={emp.hometown} />
                <InfoRow icon={faPhone} label="Số điện thoại" value={emp.phone} />
                <InfoRow icon={faEnvelope} label="Email" value={emp.email} />
            </SectionCard>

            <SectionCard title="Giấy tờ tùy thân" icon={faShield} accent="amber"
                action={
                    <div>
                        <Button className="mr-1"><FontAwesomeIcon icon={faPenToSquare} className="text-[10px]" /> Chỉnh sửa</Button>
                        <Button><FontAwesomeIcon icon={faPenToSquare} className="text-[10px]" /> Xem ảnh</Button>
                    </div>
                }>
                <InfoRow icon={faIdCard} label="Số CCCD / CMND" value={emp.idNumber} mono />
                <InfoRow icon={faCalendarDays} label="Ngày cấp" value={formatDate(emp.idIssuedDate)} />
                <InfoRow icon={faBuilding} label="Nơi cấp" value={emp.idIssuedPlace} />
            </SectionCard>

            <SectionCard title="Thông tin công tác" icon={faBuilding}>
                <InfoRow icon={faBuilding} label="Phòng ban" value={getDeptName(emp.department)} />
                <InfoRow icon={faBriefcase} label="Chức vụ" value={emp.position} />
                <InfoRow icon={faStar} label="Trình độ" value={emp.level} />
                <InfoRow icon={faClock} label="Năm công tác" value={emp.yearsOfService + " năm"} />
                <InfoRow icon={faCalendarDays} label="Ngày vào làm" value={formatDate(emp.hireDate)} />
                {emp.leaveDate && <InfoRow icon={faCalendarDays} label="Ngày nghỉ việc" value={formatDate(emp.leaveDate)} />}
            </SectionCard>

            <SectionCard title="Liên hệ khẩn cấp" icon={faPhone} accent="amber">
                <InfoRow icon={faUser} label="Họ tên" value={emp.emergencyContact?.name} />
                <InfoRow icon={faUser} label="Quan hệ" value={emp.emergencyContact?.relationship} />
                <InfoRow icon={faPhone} label="Số điện thoại" value={emp.emergencyContact?.phone} />
            </SectionCard>
        </div>
    );
}