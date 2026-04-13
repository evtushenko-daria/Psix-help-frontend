// ЛР 7: прокси запросов с фронтенда на бэкенд в dev-режиме
import { defineConfig } from "vite"; // типобезопасная конфигурация Vite
import react from "@vitejs/plugin-react"; // React-плагин для Vite

export default defineConfig({
  plugins: [react()], // подключаем React (JSX/fast refresh)
  server: {
    port: 5173, // порт dev-сервера Vite
    proxy: {
      // все эти пути уходят на Express (чтобы на клиенте были простые fetch('/api/...'))
      "/api": { target: "http://localhost:3001", changeOrigin: true },
      "/health": { target: "http://localhost:3001", changeOrigin: true },
      "/login": { target: "http://localhost:3001", changeOrigin: true },
    },
  },
});
