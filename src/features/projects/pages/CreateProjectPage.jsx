import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft,
    faFloppyDisk,
    faSpinner,
    faClipboardList,
    faCalendarDays,
    faLocationDot,
    faBuilding,
    faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";

import { useCreateProject } from "../hooks/useCreateProject";
import { CURRENCY_OPTIONS } from "../constants/Createproject";
import {
    FormField,
    FormInput,
    FormTextarea,
    FormSelect,
    SectionHeader,
} from "../components/FormFields";
import { FormDatePicker } from "../components/FormDatePicker";
import { LocationVietnam } from "../components/LocationVietnam";

function Section({ children, className = "" }) {
    return (
        <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 ${className}`}>
            {children}
        </div>
    );
}

export default function CreateProjectPage() {
    const {
        values,
        errors,
        isSubmitting,
        handleChange,
        handleBlur,
        handleSubmit,
        handleCancel,
    } = useCreateProject();

    return (
        <div className="min-h-screen dark:bg-slate-950 transition-colors duration-300 pb-16">

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleCancel}
                        className="w-9 h-9 flex items-center justify-center rounded-lg
                        border border-slate-200 dark:border-slate-700
                        text-slate-500 dark:text-slate-400
                        hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <FontAwesomeIcon icon={faArrowLeft} className="text-sm" />
                    </button>
                    <div>
                        <h1 className="text-3xl tracking-tight text-slate-900 dark:text-white">
                            Thêm dự án mới
                        </h1>
                        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                            Điền đầy đủ thông tin để tạo dự án
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={handleCancel}
                        className="px-4 py-2 rounded-lg text-sm font-medium
                        border border-slate-200 dark:border-slate-700
                        text-slate-600 dark:text-slate-300
                        hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                        Huỷ
                    </button>

                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold
                        bg-indigo-600 hover:bg-indigo-500
                        disabled:opacity-60 disabled:cursor-not-allowed
                        text-white transition-colors
                        focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    >
                        <FontAwesomeIcon icon={isSubmitting ? faSpinner : faFloppyDisk} spin={isSubmitting} />
                        {isSubmitting ? "Đang lưu…" : "Lưu dự án"}
                    </button>
                </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2 flex flex-col gap-6">

                    <Section>
                        <SectionHeader
                            icon={<FontAwesomeIcon icon={faClipboardList} />}
                            title="Thông tin cơ bản"
                            description="Mã, tên và mô tả dự án"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Mã dự án" error={errors.projectCode} required>
                                <FormInput
                                    name="projectCode"
                                    value={values.projectCode}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors.projectCode}
                                    placeholder="VD: PRJ-2026-016"
                                />
                            </FormField>

                            <FormField label="Tên dự án" error={errors.projectName} required className="col-span-2">
                                <FormInput
                                    name="projectName"
                                    value={values.projectName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors.projectName}
                                    placeholder="Tên đầy đủ của dự án"
                                />
                            </FormField>

                            <FormField label="Mô tả" className="col-span-2">
                                <FormTextarea
                                    name="description"
                                    value={values.description}
                                    onChange={handleChange}
                                    placeholder="Mô tả ngắn về dự án…"
                                    rows={3}
                                />
                            </FormField>
                        </div>
                    </Section>

                    <Section>
                        <SectionHeader
                            icon={<FontAwesomeIcon icon={faCalendarDays} />}
                            title="Thời gian"
                            description="Tiến độ và thời lượng dự kiến"
                        />
                        <div className="grid grid-cols-3 gap-4">
                            <FormField label="Ngày bắt đầu" error={errors.startDate} required>
                                <FormDatePicker
                                    name="startDate"
                                    value={values.startDate}
                                    onChange={handleChange}
                                    error={errors.startDate}
                                    placeholder="DD/MM/YYYY"
                                />
                            </FormField>

                            <FormField label="Ngày kết thúc" error={errors.endDate} required>
                                <FormDatePicker
                                    name="endDate"
                                    value={values.endDate}
                                    onChange={handleChange}
                                    error={errors.endDate}
                                    placeholder="DD/MM/YYYY"
                                    minDate={values.startDate}
                                />
                            </FormField>

                        </div>
                    </Section>

                    <Section>
                        <SectionHeader
                            icon={<FontAwesomeIcon icon={faLocationDot} />}
                            title="Địa điểm"
                            description="Vị trí thực hiện dự án"
                        />
                        <LocationVietnam
                            values={values.location}
                            onChange={handleChange}
                        />
                    </Section>
                </div>

                <div className="flex flex-col gap-6">

                    <Section>
                        <SectionHeader
                            icon={<FontAwesomeIcon icon={faBuilding} />}
                            title="Khách hàng"
                        />
                        <div className="flex flex-col gap-4">
                            <FormField label="Tên công ty" error={errors["client.name"]} required>
                                <FormInput
                                    name="client.name"
                                    value={values.client.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors["client.name"]}
                                    placeholder="VD: Công ty ABC"
                                />
                            </FormField>

                            <FormField label="Người liên hệ">
                                <FormInput
                                    name="client.contactPerson"
                                    value={values.client.contactPerson}
                                    onChange={handleChange}
                                    placeholder="Họ và tên"
                                />
                            </FormField>

                            <FormField label="Số điện thoại" error={errors["client.phone"]}>
                                <FormInput
                                    name="client.phone"
                                    value={values.client.phone}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors["client.phone"]}
                                    placeholder="VD: 0902345678"
                                />
                            </FormField>

                            <FormField label="Email" error={errors["client.email"]}>
                                <FormInput
                                    name="client.email"
                                    value={values.client.email}
                                    type="email"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors["client.email"]}
                                    placeholder="email@company.com"
                                />
                            </FormField>
                        </div>
                    </Section>

                    <Section>
                        <SectionHeader
                            icon={<FontAwesomeIcon icon={faMoneyBillWave} />}
                            title="Ngân sách"
                        />
                        <div className="flex flex-col gap-4">
                            <FormField label="Đơn vị tiền tệ">
                                <FormSelect
                                    name="budget.currency"
                                    value={values.budget.currency}
                                    onChange={handleChange}
                                    options={CURRENCY_OPTIONS}
                                />
                            </FormField>

                            <FormField label="Ngân sách dự kiến" error={errors["budget.estimatedBudget"]}>
                                <FormInput
                                    name="budget.estimatedBudget"
                                    value={values.budget.estimatedBudget}
                                    type="number"
                                    min="0"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={errors["budget.estimatedBudget"]}
                                    placeholder="VD: 100000000"
                                />
                            </FormField>

                            <FormField label="Ngân sách được duyệt">
                                <FormInput
                                    name="budget.approvedBudget"
                                    value={values.budget.approvedBudget}
                                    type="number"
                                    min="0"
                                    onChange={handleChange}
                                    placeholder="VD: 100000000"
                                />
                            </FormField>
                        </div>
                    </Section>

                </div>
            </div>
        </div>
    );
}