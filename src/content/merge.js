const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

// Deep-merges saved content over the defaults. Objects merge key by key, so a
// field added to the defaults later still gets a value; arrays (lists the admin
// edits) and plain values from the saved copy replace the default as a whole.
export function mergeContent(defaults, saved) {
  if (saved === undefined || saved === null) return defaults;
  if (isPlainObject(defaults) && isPlainObject(saved)) {
    const result = { ...defaults };
    for (const [key, value] of Object.entries(saved)) {
      result[key] = mergeContent(defaults[key], value);
    }
    return result;
  }
  return saved;
}
