// Format NPR prices: 24500 -> "Rs. 24,500"
export function npr(amount) {
  return "Rs. " + Number(amount || 0).toLocaleString("en-IN");
}

// 2024-05-01T10:30:00.000Z -> "1 May 2024"
export function shortDate(value) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// "Sony WH-CH720N Headphones!" -> "sony-wh-ch720n-headphones"
export function slugify(text) {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}
