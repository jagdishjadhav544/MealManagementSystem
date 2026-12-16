// Converts "2026-12-20T00:00:00" or "2026-12-20" into "20 Dec 2026"
export function formatDate(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}