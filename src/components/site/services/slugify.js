// Turns a heading into an anchor id ("Sound systems" -> "sound-systems").
// `fallback` is used when the text has no letters or digits.
export function slugify(text, fallback = "section") {
  const slug = String(text ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || fallback;
}
