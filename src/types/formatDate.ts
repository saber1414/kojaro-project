export const formatDate = (date?: string | null) => {
    if(!date) return "-";
    try {
        return new Intl.DateTimeFormat("fa-IR", {
            year: "numeric",
            month: "long",
            day: "numeric"
        }).format(new Date(date))
    } catch {
        return "-"
    }
};