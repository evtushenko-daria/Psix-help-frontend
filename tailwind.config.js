/** @type {import('tailwindcss').Config} */ // подсказка типов для редактора
export default { // экспорт конфигурации Tailwind
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"], // где Tailwind ищет используемые классы
  theme: { // настройки темы
    extend: { // расширяем дефолтную тему
      fontFamily: { sans: ["DM Sans", "system-ui", "sans-serif"] }, // основной шрифт приложения
      animation: { shimmer: "shimmer 1.2s ease-in-out infinite" }, // анимация для скелетонов (ЛР 7)
      keyframes: { // сами keyframes для shimmer
        shimmer: {
          "0%, 100%": { opacity: "0.45" }, // чуть тусклее
          "50%": { opacity: "1" }, // пик яркости
        },
      },
    },
  },
  plugins: [], // плагины Tailwind (не используем)
};
