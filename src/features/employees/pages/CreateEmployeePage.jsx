import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft, faFloppyDisk, faSpinner,
    faUser, faPhone, faBuilding,
    faShield,
    faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";
import { employeeService } from "@/api/employeeService";
import SectionCard from "@/features/projects/components/SectionCard";
import { FormField, FormInput, FormSelect } from "@/features/projects/components/FormFields";
import DepartmentSelect from "../components/DepartmentSelect";
import AvatarUpload from "../components/AvatarUpload";
import { GENDER_OPTIONS, INITIAL, PAY_OPTIONS, RELATION_OPTIONS, TYPE_OPTIONS } from "../constants/CreateEmployee";
import { FormAddresses } from "../components/FormAddresses";

function req(val) {
    return !val || String(val).trim() === "" ? "Trường này là bắt buộc" : "";
}
function validatePhone(val) {
    if (!val) return "Số điện thoại là bắt buộc";
    if (!/^(0|\+84)\d{9}$/.test(val.trim())) return "Số điện thoại không hợp lệ";
    return "";
}

export default function CreateEmployeePage() {
    const navigate = useNavigate();
    const [form, setForm] = useState(INITIAL);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const cleanAddress = (addr) => ({
        detail: addr?.detail ?? "",
        province: addr?.province ?? "",
        district: addr?.district ?? "",
    });

    const handleChange = useCallback((path, value) => {
        setForm(prev => {
            const keys = path.split(".");
            const newState = { ...prev };
            let cur = newState;

            keys.forEach((k, i) => {
                if (i === keys.length - 1) {
                    cur[k] = value;
                } else {
                    cur[k] = { ...cur[k] };
                    cur = cur[k];
                }
            });

            return newState;
        });

        setErrors(e => ({ ...e, [path]: "" }));
    }, []);

    const handleBlur = useCallback((path, val) => {
        const reqFields = ["fullName", "phone", "email", "dateOfBirth", "idNumber", "idIssuedDate", "idIssuedPlace", "position", "department", "hireDate"];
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
        if (req(form.email)) e.email = req(form.email);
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
            email: form.email,
            dateOfBirth: form.dateOfBirth,
            gender: form.gender,
            addresses: {
                hometown: cleanAddress(form.addresses?.hometown),
                permanent: cleanAddress(form.addresses?.permanent),
            },
            idNumber: form.idNumber,
            idIssuedDate: form.idIssuedDate,
            idIssuedPlace: form.idIssuedPlace,
            position: form.position,
            department: form.department,
            employmentType: form.employmentType,
            hireDate: form.hireDate,
            leaveDate: form.leaveDate || null,
            ...(form.level && { level: form.level }),
            ...(form.profileImage && { profileImage: form.profileImage }),
            emergencyContact: {
                name: form.emergencyContact.name,
                relationship: form.emergencyContact.relationship,
                phone: form.emergencyContact.phone,
            },
        };

        const toastId = toast.loading("Đang tạo nhân viên…");
        setSubmitting(true);
        try {
            const res = await employeeService.create(payload);
            if (res.success) {
                toast.success("Tạo nhân viên thành công!", { id: toastId });
                navigate("/employees");
            } else {
                toast.error(res.message ?? "Tạo thất bại.", { id: toastId });
            }
        } catch (err) {
            toast.error(err?.response?.data?.message ?? "Có lỗi xảy ra.", { id: toastId });
        } finally {
            setSubmitting(false);
        }
    };

    const v = (path) => path.split(".").reduce((o, k) => o?.[k] ?? "", form);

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
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Thêm nhân viên mới
                        </h1>
                        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                            Điền đầy đủ thông tin để tạo hồ sơ nhân viên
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
                        {submitting ? "Đang lưu…" : "Lưu nhân viên"}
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
                                    error={errors.fullName} placeholder="VD: Nguyễn Văn An" />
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

                            <FormField label="Email" error={errors.email} required>
                                <FormInput name="email" type="email" value={v("email")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.email} />
                            </FormField>

                            <FormField label="Số điện thoại" error={errors.phone} required>
                                <FormInput name="phone" value={v("phone")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.phone} placeholder="VD: 0901234567" />
                            </FormField>

                            <FormField label="Ảnh đại diện" className="col-span-2">
                                <AvatarUpload
                                    preview={form._avatarPreview}
                                    onChange={handleAvatarChange}
                                />
                            </FormField>
                        </div>
                    </SectionCard>

                    <SectionCard title="Địa chỉ" icon={faLocationDot}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormAddresses
                                title="Quê quán"
                                values={form.addresses?.hometown}
                                path="addresses.hometown"
                                onChange={handleChange}
                            />

                            <FormAddresses
                                title="Hộ khẩu thường trú"
                                values={form.addresses?.permanent}
                                path="addresses.permanent"
                                onChange={handleChange}
                            />
                        </div>
                    </SectionCard>

                    <SectionCard title="Giấy tờ tùy thân" icon={faShield}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Số CCCD / CMND" error={errors.idNumber} required className="col-span-2">
                                <FormInput name="idNumber" value={v("idNumber")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.idNumber} placeholder="VD: 001099012345" />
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
                                    placeholder="VD: Cục Cảnh sát ĐKQL CƯ TRÚ" />
                            </FormField>
                        </div>
                    </SectionCard>

                    <SectionCard title="Thông tin công tác" icon={faBuilding}>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Chức vụ" error={errors.position} required className="col-span-2">
                                <FormInput name="position" value={v("position")}
                                    onChange={handleChange} onBlur={handleBlur}
                                    error={errors.position} placeholder="VD: Trưởng phòng Kỹ thuật" />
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
                                    onChange={handleChange}
                                    placeholder="VD: Kỹ sư Điện khí hóa" />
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
                                    onChange={handleChange} placeholder="VD: 0912345678" />
                            </FormField>
                        </div>
                    </SectionCard>
                </div>
            </div>
        </div>
    );
}