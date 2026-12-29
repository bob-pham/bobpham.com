function monthYear(value: string) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/** "Jan 2023", "Jan 2023 - Apr 2023" or "Jan 2023 - Present". */
export function formatDate(startDate?: string, endDate?: string) {
  if (!startDate) return "";
  if (endDate === startDate) return monthYear(startDate);
  return `${monthYear(startDate)} - ${endDate ? monthYear(endDate) : "Present"}`;
}
