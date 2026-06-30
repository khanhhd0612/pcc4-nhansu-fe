import { useCallback, useState } from "react";
import * as XLSX from "xlsx";

const COLUMNS = [
    { key: "projectCode", label: "Mã dự án", numeric: false, wch: 14 },
    { key: "projectName", label: "Tên dự án", numeric: false, wch: 36 },
    { key: "client.name", label: "Khách hàng", numeric: false, wch: 28 },
    { key: "startDate", label: "Ngày bắt đầu", numeric: false, wch: 16 },
    { key: "endDate", label: "Ngày kết thúc", numeric: false, wch: 16 },
    { key: "budget.estimatedBudget", label: "Ngân sách (VND)", numeric: true, wch: 22 },
    { key: "location.city", label: "Vị trí", numeric: false, wch: 22 },
    { key: "status", label: "Trạng thái", numeric: false, wch: 16 },
];

function getNestedValue(obj, key) {
    return key.split(".").reduce((acc, k) => acc?.[k], obj) ?? null;
}

function formatValue(key, project) {
    const value = getNestedValue(project, key);
    if (value == null || value === "") return "";
    if (key === "budget.estimatedBudget") return Number(value) || value;
    if (key === "startDate" || key === "endDate") {
        const d = new Date(value);
        return isNaN(d) ? value : d.toLocaleDateString("vi-VN");
    }
    return value;
}

function buildSheetData(projects) {
    const headers = COLUMNS.map((c) => c.label);
    const rows = projects.map((p) => COLUMNS.map(({ key }) => formatValue(key, p)));
    return [headers, ...rows];
}

function styleWorkbook(wb, wsName, rowCount) {
    const ws = wb.Sheets[wsName];

    ws["!cols"] = COLUMNS.map(({ wch }) => ({ wch }));

    ws["!freeze"] = { xSplit: 0, ySplit: 1 };

    ws["!autofilter"] = { ref: `A1:${XLSX.utils.encode_col(COLUMNS.length - 1)}1` };

    for (let c = 0; c < COLUMNS.length; c++) {
        const cellRef = XLSX.utils.encode_cell({ r: 0, c });
        if (!ws[cellRef]) continue;
        ws[cellRef].s = {
            font: { bold: true, color: { rgb: "FFFFFF" }, name: "Arial", sz: 10 },
            fill: { fgColor: { rgb: "1E3A5F" } },
            alignment: { horizontal: "center", vertical: "center", wrapText: true },
            border: { bottom: { style: "medium", color: { rgb: "FFFFFF" } } },
        };
    }

    for (let r = 1; r <= rowCount; r++) {
        const bgColor = r % 2 === 0 ? "EEF2F7" : "FFFFFF";

        for (let c = 0; c < COLUMNS.length; c++) {
            const cellRef = XLSX.utils.encode_cell({ r, c });
            if (!ws[cellRef]) continue;

            const { numeric } = COLUMNS[c];
            ws[cellRef].s = {
                font: { name: "Arial", sz: 10 },
                fill: { fgColor: { rgb: bgColor } },
                alignment: { horizontal: numeric ? "right" : "left", vertical: "center" },
                border: {
                    bottom: { style: "thin", color: { rgb: "D1D5DB" } },
                    right: { style: "thin", color: { rgb: "D1D5DB" } },
                },
            };

            if (numeric && typeof ws[cellRef].v === "number") {
                ws[cellRef].z = "#,##0";
            }
        }
    }
}

function buildFilename(page, limit) {
    const date = new Date().toISOString().slice(0, 10);
    return `DanhSachDuAn_Trang${page}_${limit}muc_${date}.xlsx`;
}

export function useExportExcel({ data, page = 1, limit = 10 }) {
    const [isExporting, setIsExporting] = useState(false);

    const exportExcel = useCallback(async () => {
        if (!data?.length) return;

        setIsExporting(true);
        try {
            await new Promise((r) => setTimeout(r, 30));

            const ws = XLSX.utils.aoa_to_sheet(buildSheetData(data));
            const wb = XLSX.utils.book_new();
            const wsName = "Dự án";

            XLSX.utils.book_append_sheet(wb, ws, wsName);
            styleWorkbook(wb, wsName, data.length);
            XLSX.writeFile(wb, buildFilename(page, limit));
        } finally {
            setIsExporting(false);
        }
    }, [data, page, limit]);

    return { exportExcel, isExporting };
}