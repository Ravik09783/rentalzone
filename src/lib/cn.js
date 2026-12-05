// Joins class names, skipping falsy values. Objects add their keys whose values
// are truthy: cn("a", cond && "b", { c: isC }).
export function cn(...args) {
  const out = [];
  for (const a of args.flat()) {
    if (!a) continue;
    if (typeof a === "string" || typeof a === "number") out.push(a);
    else if (typeof a === "object") for (const [k, v] of Object.entries(a)) if (v) out.push(k);
  }
  return out.join(" ");
}
