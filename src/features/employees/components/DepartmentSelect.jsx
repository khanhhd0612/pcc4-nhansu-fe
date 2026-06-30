import { useEffect, useState } from "react";
import { departmentService } from "@/api/departmentService";
import { FormSelect } from "@/features/projects/components/FormFields";

export default function DepartmentSelect({ name = "department", value, onChange, placeholder = "Tất cả phòng ban", error }) {
    const [options, setOptions] = useState([{ value: "", label: "Đang tải…" }]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        departmentService.getAll()
            .then(res => {
                if (res.success) {
                    const list = res.data.results ?? [];
                    setOptions([
                        { value: "", label: placeholder },
                        ...list.map(d => ({
                            value: d._id ?? d.id,
                            label: d.departmentName ?? d.name ?? "—",
                        })),
                    ]);
                }
            })
            .catch(() => {
                setOptions([{ value: "", label: "Không tải được phòng ban" }]);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <FormSelect
            name={name}
            value={value}
            onChange={onChange}
            options={options}
            error={error}
            disabled={loading}
        />
    );
}