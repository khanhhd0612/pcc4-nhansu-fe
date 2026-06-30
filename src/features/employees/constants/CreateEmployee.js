export const GENDER_OPTIONS = [
    { value: "Nam", label: "Nam" },
    { value: "Nữ", label: "Nữ" },
    { value: "Khác", label: "Khác" },
];

export const TYPE_OPTIONS = [
    { value: "full-time", label: "Toàn thời gian" },
    { value: "part-time", label: "Bán thời gian" },
    { value: "contract", label: "Hợp đồng" },
    { value: "temporary", label: "Tạm thời" },
];

export const PAY_OPTIONS = [
    { value: "monthly", label: "Hàng tháng" },
    { value: "weekly", label: "Hàng tuần" },
    { value: "daily", label: "Hàng ngày" },
];

export const RELATION_OPTIONS = [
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

export const INITIAL = {
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "Nam",
    addresses: {
        hometown: {},
        permanent: {},
    },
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
    salary: {
        salaryGrade: "",
        salaryGroup: "",
        salaryBasic: "",
        paymentFrequency: "monthly",
    },
    emergencyContact: {
        name: "",
        relationship: "",
        phone: "",
    },
};