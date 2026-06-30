const AVATAR_COLORS = [
    "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400",
    "bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400",
    "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400",
    "bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400",
    "bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400",
    "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400",
];

function getInitials(name = "") {
    return name.split(" ").slice(-2).map((w) => w[0]).join("").toUpperCase();
}

function avatarColor(id = "") {
    const n = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    return AVATAR_COLORS[n % AVATAR_COLORS.length];
}

export default function Avatar({ employee }) {
    if (employee.profileImage) {
        return (
            <img
                src={employee.profileImage}
                alt={employee.fullName}
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
            />
        );
    }
    return (
        <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs ${avatarColor(employee._id)}`}>
            {getInitials(employee.fullName)}
        </div>
    );
}