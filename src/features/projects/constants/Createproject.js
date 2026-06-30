export const INITIAL_VALUES = {
    projectCode: "",
    projectName: "",
    description: "",
    startDate: "",
    endDate: "",

    location: {
        address: "",
        district: "",
        provinceCode: "",
        districtCode: "",
        city: "",
        coordinates: { lat: "", lng: "" },
    },

    client: {
        name: "",
        contactPerson: "",
        phone: "",
        email: "",
    },

    budget: {
        estimatedBudget: "",
        approvedBudget: "",
        currency: "VND",
    },
};

export const CURRENCY_OPTIONS = [
    { value: "VND", label: "VND" },
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
];

export function validateField(name, value) {
    switch (name) {
        case "projectCode":
            return value.trim() ? "" : "Mã dự án không được để trống";
        case "projectName":
            return value.trim() ? "" : "Tên dự án không được để trống";
        case "startDate":
            return value ? "" : "Ngày bắt đầu không được để trống";
        case "endDate":
            return value ? "" : "Ngày kết thúc không được để trống";
        case "client.name":
            return value.trim() ? "" : "Tên khách hàng không được để trống";
        case "client.email":
            if (!value.trim()) return "";
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Email không hợp lệ";
        case "client.phone":
            if (!value.trim()) return "";
            return /^[0-9]{9,11}$/.test(value.replace(/\s/g, "")) ? "" : "Số điện thoại không hợp lệ";
        case "budget.estimatedBudget":
            return value === "" || Number(value) >= 0 ? "" : "Ngân sách không hợp lệ";
        default:
            return "";
    }
}

export function validateAll(values) {
    const errors = {};
    const required = ["projectCode", "projectName", "startDate", "endDate", "client.name"];

    required.forEach((field) => {
        const val = field.includes(".")
            ? field.split(".").reduce((o, k) => o?.[k], values) ?? ""
            : values[field] ?? "";
        const err = validateField(field, String(val));
        if (err) errors[field] = err;
    });

    if (values.startDate && values.endDate && values.endDate < values.startDate) {
        errors.endDate = "Ngày kết thúc phải sau ngày bắt đầu";
    }

    return errors;
}