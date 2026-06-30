export default function getDeptName(dept) {
    if (!dept) return "—";
    if (typeof dept === "object") return dept.departmentName ?? dept.name ?? "—";
    return "—";
}