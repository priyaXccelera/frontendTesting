/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        surface: "#f8fafc",
        muted: "#64748b",
        accent: "#f59e0b",
        danger: "#ef4444",
        success: "#16a34a",
        border: "#e2e8f0",
        card: "#ffffff",
        background: "#f1f5f9",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "12px",
        xl: "16px",
      },
    },
  },
  plugins: [],
}
