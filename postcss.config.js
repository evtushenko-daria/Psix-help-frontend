// ЛР 3: PostCSS-плагины для Tailwind
export default { // экспортируем конфиг PostCSS
  plugins: { // список плагинов
    tailwindcss: {}, // Tailwind обрабатывает @tailwind директивы
    autoprefixer: {}, // добавляет вендорные префиксы где нужно
  },
};
