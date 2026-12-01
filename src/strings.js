export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function titleCase(text) {
  return text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function truncate(text, maxLength) {
  if (maxLength < 1) {
    return "";
  }
  if (text.length <= maxLength) {
    return text;
  }
  const head = text.slice(0, maxLength - 1);
  const lastSpace = head.lastIndexOf(" ");
  if (lastSpace > 0) {
    return head.slice(0, lastSpace).trimEnd() + "…";
  }
  return head + "…";
}
