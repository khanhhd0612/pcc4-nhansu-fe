export function formatCurrency(amount, currency = "VND") {
    return `${new Intl.NumberFormat("vi-VN").format(amount)} ${currency}`;
}

export function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("vi-VN");
}

//Rút gọn text dài
export function truncate(text, maxLength = 30) {
    if (!text || text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
}

export function roundNumber(num) {
    return Math.round(num / 1000) * 1000;
}