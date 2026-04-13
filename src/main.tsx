// ЛР 3: точка входа React-приложения (рендер + роутер)
import { StrictMode } from "react"; // помогает ловить проблемы в dev-режиме
import { createRoot } from "react-dom/client"; // создаём корень React 18
import { BrowserRouter } from "react-router-dom"; // роутинг в браузере
import App from "./App"; // корневой компонент с маршрутами
import "./index.css"; // глобальные стили (Tailwind + тема)

// Берём div#root из index.html и рендерим туда приложение.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
