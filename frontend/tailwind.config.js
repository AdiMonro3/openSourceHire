const config = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        surface: {
          DEFAULT: "#0A0A0B",
          raised: "#131316",
          muted: "#17171B",
          hover: "#1C1C20",
          border: "rgba(255, 255, 255, 0.08)",
          "border-strong": "rgba(255, 255, 255, 0.14)",
        },
        ink: {
          DEFAULT: "#F5F5F7",
          muted: "#9A9AA3",
          subtle: "#6B6B74",
          faint: "#4A4A52",
        },
        accent: {
          DEFAULT: "#E4E4E7",
          strong: "#FFFFFF",
          soft: "rgba(255, 255, 255, 0.10)",
          ring: "rgba(255, 255, 255, 0.35)",
        },
      },
      boxShadow: {
        card: "0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 8px 24px -12px rgba(0, 0, 0, 0.6)",
        "card-hover":
          "0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 16px 40px -12px rgba(0, 0, 0, 0.7)",
        glow: "0 0 0 1px rgba(255, 255, 255, 0.25), 0 8px 32px -8px rgba(255, 255, 255, 0.25)",
      },
      backgroundImage: {
        "accent-gradient":
          "linear-gradient(135deg, #52525b 0%, #a1a1aa 50%, #f4f4f5 100%)",
        "title-gradient":
          "linear-gradient(135deg, #ffffff 0%, #d4d4d8 40%, #a1a1aa 100%)",
        "grid-faint":
          "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms ease-out both",
        shimmer: "shimmer 1.8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
