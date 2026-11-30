import type { Config } from "tailwindcss"
import typography from "@tailwindcss/typography"

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-geist-mono)"],
      },
      transitionTimingFunction: {
        reveal: "cubic-bezier(.2,.8,.2,1)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: "#64CCC5",
        "glitch-red": "#ff5c7a",
      },
    },
  },
  plugins: [typography()],
} satisfies Config
