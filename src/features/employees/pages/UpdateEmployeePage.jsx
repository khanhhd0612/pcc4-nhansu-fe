import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft, faFloppyDisk, faSpinner, faTriangleExclamation,
    faUser, faShield, faBuilding, faLocationDot, faPhone,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { employeeService } from "@/api/employeeService";
import { FormField, FormInput, FormSelect } from "@/features/projects/components/FormFields";
import DepartmentSelect from "../components/DepartmentSelect";
import SectionCard from "@/features/projects/components/SectionCard";
import AvatarUpload from "../components/AvatarUpload";
import { FormAddresses } from "../components/FormAddresses";

const GENDER_OPTIONS = [
    { value: "Nam", label: "Nam" },
    { value: "Nữ", label: "Nữ" },
    { value: "Khác", label: "Khác" },
];

const TYPE_OPTIONS = [
    { value: "full-time", label: "Toàn thời gian" },
    { value: "part-time", label: "Bán thời gian" },
    { value: "contract", label: "Hợp đồng" },
    { value: "temporary", label: "Tạm thời" },
];

const RELATION_OPTIONS = [
    { value: "", label: "-- Chọn quan hệ --" },
    { value: "Vợ", label: "Vợ" },
    { value: "Chồng", label: "Chồng" },
    { value: "Bố", label: "Bố" },
    { value: "Mẹ", label: "Mẹ" },
    { value: "Con", label: "Con" },
    { value: "Anh/Em", label: "Anh / Em" },
    { value: "Chị/Em", label: "Chị / Em" },
    { value: "Khác", label: "Khác" },
];

function toDateInput(str) {
    if (!str) return "";
    return str.slice(0, 10);
}

function req(val) {
    return !val || String(val).trim() === "" ? "Trường này là bắt buộc" : "";
}

function validatePhone(val) {
    if (!val) return "Số điện thoại là bắt buộc";
    if (!/^(0|\+84)\d{9}$/.test(val.trim())) return "Số điện thoại không hợp lệ";
    return "";
}

export default function UpdateEmployeePage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [employee, setEmployee] = useState(null);
    const [errors, setErrors] = useState({});

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        dateOfBirth: "",
        gender: "Nam",
        idNumber: "",
        idIssuedDate: "",
        idIssuedPlace: "",
        position: "",
        department: "",
        employmentType: "full-time",
        hireDate: "",
        level: "",
        profileImage: null,
        _avatarPreview: "",
        addresses: {
            hometown: { province: "", district: "", detail: "", provinceCode: "", districtCode: "" },
            permanent: { province: "", district: "", detail: "", provinceCode: "", districtCode: "" },
        },
        emergencyContact: { name: "", relationship: "", phone: "" },
    });

    useEffect(() => {
        if (!id) return;
        employeeService.getById(id)
            .then(res => {
                if (!res.success) throw new Error(res.message ?? "Lỗi");
                const e = res.data;
                setEmployee(e);
                setForm({
                    fullName: e.fullName ?? "",
                    phone: e.phone ?? "",
                    dateOfBirth: toDateInput(e.dateOfBirth),
                    gender: e.gender ?? "Nam",
                    idNumber: e.idNumber ?? "",
                    idIssuedDate: toDateInput(e.idIssuedDate),
                    idIssuedPlace: e.idIssuedPlace ?? "",
                    position: e.position ?? "",
                    department: e.department?.id ?? e.department?._id ?? "",
                    employmentType: e.employmentType ?? "full-time",
                    hireDate: toDateInput(e.hireDate),
                    level: e.level ?? "",
                    profileImage: null,
                    _avatarPreview: "",
                    addresses: {
                        hometown: {
                            province: e.addresses?.hometown?.province ?? "",
                            district: e.addresses?.hometown?.district ?? "",
                            detail: e.addresses?.hometown?.detail ?? "",
                            provinceCode: "",
                            districtCode: "",
                        },
                        permanent: {
                            province: e.addresses?.permanent?.province ?? "",
                            district: e.addresses?.permanent?.district ?? "",
                            detail: e.addresses?.permanent?.detail ?? "",
                            provinceCode: "",
                            districtCode: "",
                        },
                    },
                    emergencyContact: {
                        name: e.emergencyContact?.name ?? "",
                        relationship: e.emergencyContact?.relationship ?? "",
                        phone: e.emergencyContact?.phone ?? "",
                    },
                });
            })
            .catch(e => toast.error(e.message || "Không thể tải thông tin nhân viên."))
            .finally(() => setLoading(false));
    }, [id]);

    const handleChange = useCallback((path, val) => {
        const keys = path.split(".");
        setForm(prev => {
            if (keys.length === 1) return { ...prev, [keys[0]]: val };
            if (keys.length === 2) return { ...prev, [keys[0]]: { ...prev[keys[0]], [keys[1]]: val } };
            if (keys.length === 3) return {
                ...prev,
                [keys[0]]: {
                    ...prev[keys[0]],
                    [keys[1]]: { ...prev[keys[0]][keys[1]], [keys[2]]: val },
                },
            };
            return prev;
        });
        setErrors(e => ({ ...e, [path]: "" }));
    }, []);

    const handleBlur = useCallback((path, val) => {
        const reqFields = ["fullName", "phone", "dateOfBirth", "idNumber", "idIssuedDate", "idIssuedPlace", "position", "department", "hireDate"];
        if (!reqFields.includes(path)) return;
        const err = path === "phone" ? validatePhone(val) : req(val);
        if (err) setErrors(e => ({ ...e, [path]: err }));
    }, []);

    const handleAvatarChange = useCallback((file, preview) => {
        setForm(prev => ({ ...prev, profileImage: file, _avatarPreview: preview }));
    }, []);

    const validate = () => {
        const e = {};
        if (req(form.fullName)) e.fullName = req(form.fullName);
        if (validatePhone(form.phone)) e.phone = validatePhone(form.phone);
        if (req(form.dateOfBirth)) e.dateOfBirth = req(form.dateOfBirth);
        if (req(form.idNumber)) e.idNumber = req(form.idNumber);
        if (req(form.idIssuedDate)) e.idIssuedDate = req(form.idIssuedDate);
        if (req(form.idIssuedPlace)) e.idIssuedPlace = req(form.idIssuedPlace);
        if (req(form.position)) e.position = req(form.position);
        if (req(form.department)) e.department = req(form.department);
        if (req(form.hireDate)) e.hireDate = req(form.hireDate);
        return e;
    };

    const handleSubmit = async () => {
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            toast.error("Vui lòng kiểm tra lại các trường bắt buộc.");
            setTimeout(() => {
                document.querySelector("[data-error='true']")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 50);
            return;
        }

        const payload = {
            fullName: form.fullName,
            phone: form.phone,
            dateOfBirth: form.dateOfBirth,
            gender: form.gender,
            idNumber: form.idNumber,
            idIssuedDate: form.idIssuedDate,
            idIssuedPlace: form.idIssuedPlace,
            position: form.position,
            department: form.department,
            employmentType: form.employmentType,
            hireDate: form.hireDate,
            ...(form.level && { level: form.level }),
            ...(form.profileImage && { profileImage: form.profileImage }),
            addresses: {
                hometown: {
                    province: form.addresses.hometown.province,
                    district: form.addresses.hometown.district,
                    detail: form.addresses.hometown.detail,
                },
                permanent: {
                    province: form.addresses.permanent.province,
                    district: form.addresses.permanent.district,
                    detail: form.addresses.permanent.detail,
                },
            },
            emergencyContact: {
                name: form.emergencyContact.name,
                relationship: form.emergencyContact.relationship,
                phone: form.emergencyContact.phone,
            },
        };

        const toastId = toast.loading("Đang cập nhật nhân viên…");
        setSubmitting(true);
        try {
            const res = await employeeService.update(id, payload);
            if (res.success) {
                toast.success("Cập nhật thành công!", { id: toastId });
                navigate(`/employees/${id}`);
            } else {
                toast.error(res.message ?? "Cập nhật thất bại.", { id: toastId });
            }
        } catch (err) {
            toast.error(err?.response?.data?.message ?? "Có lỗi xảy ra.", { id: toastId });
        } finally {
            setSubmitting(false);
        }
    };

    const v = (path) => path.split(".").reduce((o, k) => o?.[k] ?? "", form);

    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <FontAwesomeIcon icon={faSpinner} spin className="text-3xl text-indigo-500" />
        </div>
    );

    if (!employee) return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-3xl text-red-400" />
            <p className="text-sm">Không tìm thấy nhân viên.</p>
            <button onClick={() => navigate(-1)} className="text-sm text-indigo-500 hover:underline">Quay lại</button>
        </div>
    );

    return (
        <div className="pb-20 text-slate-800 dark:text-slate-100">

            <div className="flex items-start justify-between gap-4 mb-7">
                <div className="flex items-start gap-3">
                    <button type="button" onClick={() => navigate(-1)}
                        className="mt-1 w-9 h-9 shrink-0 flex items-center justify-center rounded-lg
                            border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800
                            text-slate-500 hover:text-slate-700 dark:hover:text-slate-200
                            transition-colors shadow-sm">
                        <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Chỉnh sửa hồ sơ</p>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            {employee.fullName}
                        </h1>
                        <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                            Mã: {employee.employeeCode}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2 shrink-0">
                    <button type="button" onClick={() => navigate(-1)}
                        className="px-4 py-2 rounded-lg text-sm font-medium
                            border border-slate-200 dark:border-slate-700
                            text-slate-600 dark:text-slate-300
                            hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        Huỷ
                    </button>
                    <button type="button" onClick={handleSubmit} disabled={submitting}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold
                            bg-indigo-600 hover:bg-indigo-500 text-white
                            disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
                        <FontAwesomeIcon icon={submitting ? faSpinner : faFloppyDisk} spin={submitting} />
                        {submitting ? "Đang lưu…" : "Lưu thay đổi"}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                <div className="lg:col-span-2 flex flex-col gap-5">

                    <SectionCard title="Thông tin cá nhân" icon={faUser}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Họ và tên" error={errors.fullName} required className="col-span-2">
                                <FormInput name="fullName" value={v("fullName")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.fullName} placeholder="Nguyễn Văn An" />
                            </FormField>

                            <FormField label="Giới tính">
                                <FormSelect name="gender" value={v("gender")}
                                    onChange={handleChange} options={GENDER_OPTIONS} />
                            </FormField>

                            <FormField label="Ngày sinh" error={errors.dateOfBirth} required>
                                <FormInput name="dateOfBirth" type="date" value={v("dateOfBirth")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.dateOfBirth} />
                            </FormField>

                            <FormField label="Số điện thoại" error={errors.phone} required className="col-span-2">
                                <FormInput name="phone" value={v("phone")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.phone} placeholder="0901234567" />
                            </FormField>

                            <FormField label="Ảnh đại diện" className="col-span-2">
                                <AvatarUpload
                                    preview={form._avatarPreview}
                                    currentUrl={employee.profileImage}
                                    onChange={handleAvatarChange}
                                />
                            </FormField>
                        </div>
                    </SectionCard>

                    <SectionCard title="Giấy tờ tùy thân" icon={faShield}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Số CCCD / CMND" error={errors.idNumber} required className="col-span-2">
                                <FormInput name="idNumber" value={v("idNumber")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.idNumber} placeholder="001099012345" />
                            </FormField>

                            <FormField label="Ngày cấp" error={errors.idIssuedDate} required>
                                <FormInput name="idIssuedDate" type="date" value={v("idIssuedDate")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.idIssuedDate} />
                            </FormField>

                            <FormField label="Nơi cấp" error={errors.idIssuedPlace} required>
                                <FormInput name="idIssuedPlace" value={v("idIssuedPlace")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.idIssuedPlace}
                                    placeholder="Cục Cảnh sát ĐKQL CƯ TRÚ" />
                            </FormField>
                        </div>
                    </SectionCard>

                    <SectionCard title="Thông tin công tác" icon={faBuilding}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Chức vụ" error={errors.position} required className="col-span-2">
                                <FormInput name="position" value={v("position")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.position} placeholder="Trưởng phòng Kỹ thuật" />
                            </FormField>

                            <FormField label="Phòng ban" error={errors.department} required className="col-span-2">
                                <DepartmentSelect
                                    name="department"
                                    value={v("department")}
                                    onChange={(name, val) => { handleChange(name, val); handleBlur(name, val); }}
                                    placeholder="-- Chọn phòng ban --"
                                    error={errors.department}
                                />
                            </FormField>

                            <FormField label="Cấp bậc / Trình độ" className="col-span-2">
                                <FormInput name="level" value={v("level")}
                                    onChange={handleChange} placeholder="Kỹ sư Điện khí hóa" />
                            </FormField>

                            <FormField label="Loại hình hợp đồng">
                                <FormSelect name="employmentType" value={v("employmentType")}
                                    onChange={handleChange} options={TYPE_OPTIONS} />
                            </FormField>

                            <FormField label="Ngày vào làm" error={errors.hireDate} required>
                                <FormInput name="hireDate" type="date" value={v("hireDate")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.hireDate} />
                            </FormField>
                        </div>
                    </SectionCard>

                    <SectionCard title="Địa chỉ" icon={faLocationDot}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormAddresses
                                title="Quê quán"
                                values={form.addresses.hometown}
                                onChange={handleChange}
                                path="addresses.hometown"
                            />
                            <FormAddresses
                                title="Thường trú"
                                values={form.addresses.permanent}
                                onChange={handleChange}
                                path="addresses.permanent"
                            />
                        </div>
                    </SectionCard>
                </div>

                <div className="flex flex-col gap-5">

                    <SectionCard title="Liên hệ khẩn cấp" icon={faPhone}>
                        <div className="flex flex-col gap-4">
                            <FormField label="Họ và tên">
                                <FormInput name="emergencyContact.name"
                                    value={v("emergencyContact.name")}
                                    onChange={handleChange} placeholder="Họ tên người liên hệ" />
                            </FormField>

                            <FormField label="Quan hệ">
                                <FormSelect name="emergencyContact.relationship"
                                    value={v("emergencyContact.relationship")}
                                    onChange={handleChange} options={RELATION_OPTIONS} />
                            </FormField>

                            <FormField label="Số điện thoại">
                                <FormInput name="emergencyContact.phone"
                                    value={v("emergencyContact.phone")}
                                    onChange={handleChange} placeholder="0912345678" />
                            </FormField>
                        </div>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
}