export const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";

    // handle dd/MM/yyyy like "12/08/2025"
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      const [day, month, year] = dateString.split("/");
      return new Date(+year, +month - 1, +day).toLocaleDateString("en-US", {
        month: "short", // Aug
        day: "2-digit", // 15
        year: "numeric", // 2025
      });
    }

    // otherwise assume ISO/datetime string
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date";

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };