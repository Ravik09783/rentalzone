// Colour choices the admin can pick for icons and cards. Full class names are
// spelled out here so Tailwind finds them when it scans the source.
// Keys are stored in the database: only add, never rename.

export const TEXT_COLORS = {
  purple: ["Purple", "text-purple-600"],
  blue: ["Blue", "text-blue-600"],
  yellow: ["Yellow", "text-yellow-600"],
  green: ["Green", "text-green-600"],
  red: ["Red", "text-red-600"],
  indigo: ["Indigo", "text-indigo-600"],
  pink: ["Pink", "text-pink-600"],
  gray: ["Grey", "text-gray-600"],
};

const BORDER_COLORS = {
  purple: "border-purple-500",
  blue: "border-blue-500",
  yellow: "border-yellow-500",
  green: "border-green-500",
  red: "border-red-500",
  indigo: "border-indigo-500",
  pink: "border-pink-500",
  gray: "border-gray-500",
};

export const GRADIENTS = {
  "purple-indigo": ["Purple to indigo", "from-purple-500 to-indigo-600"],
  "blue-cyan": ["Blue to cyan", "from-blue-500 to-cyan-600"],
  "pink-rose": ["Pink to rose", "from-pink-500 to-rose-600"],
  "green-emerald": ["Green to emerald", "from-green-500 to-emerald-600"],
  "orange-amber": ["Orange to amber", "from-orange-500 to-amber-600"],
  "gray-slate": ["Grey to slate", "from-gray-600 to-slate-800"],
};

const toOptions = (map) => Object.entries(map).map(([value, [label]]) => ({ value, label }));

export const TEXT_COLOR_OPTIONS = toOptions(TEXT_COLORS);
export const GRADIENT_OPTIONS = toOptions(GRADIENTS);

export const textColorClass = (key) => (TEXT_COLORS[key] ?? TEXT_COLORS.purple)[1];
export const borderColorClass = (key) => BORDER_COLORS[key] ?? BORDER_COLORS.purple;
export const gradientClass = (key) => (GRADIENTS[key] ?? GRADIENTS["purple-indigo"])[1];
