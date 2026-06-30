export const PROJECT_STATUS = {
    PLANNING: "planning",
    IN_PROGRESS: "in_progress",
    COMPLETED: "completed",
    PAUSED: "paused",
    CANCELLED: "cancelled",
};

export const STATUS_LABELS = {
    [PROJECT_STATUS.PLANNING]: "Lên kế hoạch",
    [PROJECT_STATUS.IN_PROGRESS]: "Đang thực hiện",
    [PROJECT_STATUS.COMPLETED]: "Hoàn thành",
    [PROJECT_STATUS.PAUSED]: "Tạm dừng",
    [PROJECT_STATUS.CANCELLED]: "Đã huỷ",
};


export const STATUS_STYLES = {
    [PROJECT_STATUS.PLANNING]: {
        wrapper:
            "bg-blue-50 text-blue-600 border-blue-200 " +
            "dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
        dot: "bg-blue-500",
    },

    [PROJECT_STATUS.IN_PROGRESS]: {
        wrapper:
            "bg-amber-50 text-amber-600 border-amber-200 " +
            "dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
        dot: "bg-amber-500 animate-pulse",
    },

    [PROJECT_STATUS.COMPLETED]: {
        wrapper:
            "bg-emerald-50 text-emerald-600 border-emerald-200 " +
            "dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
        dot: "bg-emerald-500",
    },

    [PROJECT_STATUS.PAUSED]: {
        wrapper:
            "bg-purple-50 text-purple-600 border-purple-200 " +
            "dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20",
        dot: "bg-purple-500",
    },

    [PROJECT_STATUS.CANCELLED]: {
        wrapper:
            "bg-red-50 text-red-600 border-red-200 " +
            "dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
        dot: "bg-red-500",
    },
};


export const NAV_ITEMS = [
    { icon: "dashboard", label: "Dashboard", path: "/" },
    { icon: "business_center", label: "Projects", path: "/projects" },
    { icon: "group", label: "Clients", path: "/clients" },
    { icon: "bar_chart", label: "Reports", path: "/reports" },
];

export const NAV_BOTTOM = [
    { icon: "settings", label: "Settings", path: "/settings" },
    { icon: "help", label: "Help", path: "/help" },
];