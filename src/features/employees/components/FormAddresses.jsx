import { FormField, FormInput } from "@/features/projects/components/FormFields";
import { useState, useEffect } from "react";

export function FormAddresses({ title, values, onChange, path }) {
    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [loadingProvinces, setLoadingProvinces] = useState(false);
    const [loadingDistricts, setLoadingDistricts] = useState(false);

    useEffect(() => {
        setLoadingProvinces(true);
        fetch("https://provinces.open-api.vn/api/p/")
            .then(r => r.json())
            .then(data => {
                setProvinces(data);

                if (values?.province && !values?.provinceCode) {
                    const matched = data.find(p =>
                        p.name.toLowerCase() === values.province.toLowerCase()
                    );
                    if (matched) {
                        onChange(`${path}.provinceCode`, String(matched.code));
                    }
                }
            })
            .catch(() => setProvinces([]))
            .finally(() => setLoadingProvinces(false));
    }, []);

    useEffect(() => {
        if (!values?.provinceCode) {
            setDistricts([]);
            return;
        }

        setLoadingDistricts(true);
        fetch(`https://provinces.open-api.vn/api/p/${values.provinceCode}?depth=2`)
            .then(r => r.json())
            .then(data => {
                const list = data.districts ?? [];
                setDistricts(list);

                if (values?.district && !values?.districtCode) {
                    const matched = list.find(d =>
                        d.name.toLowerCase() === values.district.toLowerCase()
                    );
                    if (matched) {
                        onChange(`${path}.districtCode`, String(matched.code));
                    }
                }
            })
            .catch(() => setDistricts([]))
            .finally(() => setLoadingDistricts(false));
    }, [values?.provinceCode]);

    const handleProvinceChange = (e) => {
        const code = e.target.value;
        const name = provinces.find(p => String(p.code) === code)?.name ?? "";
        onChange(`${path}.provinceCode`, code);
        onChange(`${path}.province`, name);
        onChange(`${path}.districtCode`, "");
        onChange(`${path}.district`, "");
    };

    const handleDistrictChange = (e) => {
        const code = e.target.value;
        const name = districts.find(d => String(d.code) === code)?.name ?? "";
        onChange(`${path}.districtCode`, code);
        onChange(`${path}.district`, name);
    };

    const selectCls = `
        w-full px-3 py-2 rounded-lg text-sm
        border border-slate-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        text-slate-900 dark:text-slate-100
        focus:outline-none focus:ring-2 focus:ring-indigo-500/40
    `;

    return (
        <div className="flex flex-col gap-4 border rounded-lg p-4">
            <h3 className="font-semibold text-sm">{title}</h3>

            <div className="grid grid-cols-2 gap-4">
                <FormField label="Địa chỉ chi tiết" className="col-span-2">
                    <FormInput
                        name={`${path}.detail`}
                        value={values?.detail ?? ""}
                        placeholder="Số nhà, tên đường…"
                        onChange={onChange}
                    />
                </FormField>

                <FormField label="Tỉnh / Thành phố">
                    <select
                        className={selectCls}
                        value={values?.provinceCode ?? ""}
                        onChange={handleProvinceChange}
                        disabled={loadingProvinces}
                    >
                        <option value="">
                            {loadingProvinces ? "Đang tải..." : "-- Chọn tỉnh/thành --"}
                        </option>
                        {provinces.map(p => (
                            <option key={p.code} value={String(p.code)}>{p.name}</option>
                        ))}
                    </select>
                </FormField>

                <FormField label="Quận / Huyện">
                    <select
                        className={selectCls}
                        value={values?.districtCode ?? ""}
                        onChange={handleDistrictChange}
                        disabled={!values?.provinceCode || loadingDistricts}
                    >
                        <option value="">
                            {loadingDistricts
                                ? "Đang tải..."
                                : !values?.provinceCode
                                    ? "Chọn tỉnh trước"
                                    : "-- Chọn quận/huyện --"}
                        </option>
                        {districts.map(d => (
                            <option key={d.code} value={String(d.code)}>{d.name}</option>
                        ))}
                    </select>
                </FormField>
            </div>
        </div>
    );
}