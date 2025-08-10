// Color constants for consistent theming across the application

export const BRAND_COLORS = {
  // Primary brand colors
  primary: {
    50: "from-indigo-50",
    100: "via-blue-50",
    200: "to-purple-50",
    // Dark variants
    950: "dark:from-indigo-950",
    900: "dark:via-blue-950",
    850: "dark:to-purple-950",
  },

  background: {
    primary: "bg-primary",
    secondary: "bg-accent/70",
  },

  // Hero gradient backgrounds
  gradients: {
    main: "bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-indigo-950 dark:via-blue-950 dark:to-purple-950",
    subtle: "bg-gradient-to-br from-primary/20 via-primary/10 to-background",
    card: "bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm",
  },
};

export const CATEGORY_COLORS = {
  // Study Materials Categories
  book: {
    bg: "bg-indigo-500",
    text: "text-indigo-700",
    bgLight: "bg-indigo-100",
    bgDark: "dark:bg-indigo-900",
    textDark: "dark:text-indigo-300",
  },
  notes: {
    bg: "bg-blue-500",
    text: "text-blue-700",
    bgLight: "bg-blue-100",
    bgDark: "dark:bg-blue-900",
    textDark: "dark:text-blue-300",
  },
  presentation: {
    bg: "bg-purple-500",
    text: "text-purple-700",
    bgLight: "bg-purple-100",
    bgDark: "dark:bg-purple-900",
    textDark: "dark:text-purple-300",
  },
  video: {
    bg: "bg-red-500",
    text: "text-red-700",
    bgLight: "bg-red-100",
    bgDark: "dark:bg-red-900",
    textDark: "dark:text-red-300",
  },
  tutorial: {
    bg: "bg-orange-500",
    text: "text-orange-700",
    bgLight: "bg-orange-100",
    bgDark: "dark:bg-orange-900",
    textDark: "dark:text-orange-300",
  },
  assignment: {
    bg: "bg-teal-500",
    text: "text-teal-700",
    bgLight: "bg-teal-100",
    bgDark: "dark:bg-teal-900",
    textDark: "dark:text-teal-300",
  },
  project: {
    bg: "bg-emerald-500",
    text: "text-emerald-700",
    bgLight: "bg-emerald-100",
    bgDark: "dark:bg-emerald-900",
    textDark: "dark:text-emerald-300",
  },

  // Paper Solutions Categories
  written: {
    bg: "bg-green-500",
    text: "text-green-700",
    bgLight: "bg-green-100",
    bgDark: "dark:bg-green-900",
    textDark: "dark:text-green-300",
  },
  stepbystep: {
    bg: "bg-blue-500",
    text: "text-blue-700",
    bgLight: "bg-blue-100",
    bgDark: "dark:bg-blue-900",
    textDark: "dark:text-blue-300",
  },
  quick: {
    bg: "bg-yellow-500",
    text: "text-yellow-700",
    bgLight: "bg-yellow-100",
    bgDark: "dark:bg-yellow-900",
    textDark: "dark:text-yellow-300",
  },
};

export const STATS_COLORS = {
  // Stats cards consistent colors
  primary: {
    icon: "text-indigo-600",
    text: "text-indigo-600",
  },
  secondary: {
    icon: "text-blue-600",
    text: "text-blue-600",
  },
  tertiary: {
    icon: "text-purple-600",
    text: "text-purple-600",
  },
  quaternary: {
    icon: "text-emerald-600",
    text: "text-emerald-600",
  },
};

export const DIFFICULTY_COLORS = {
  beginner: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  easy: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  intermediate:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  medium:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  advanced: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
  hard: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
};

export const EXAM_TYPE_COLORS = {
  winter: {
    variant: "default" as const,
    emoji: "❄️",
  },
  summer: {
    variant: "secondary" as const,
    emoji: "☀️",
  },
};
