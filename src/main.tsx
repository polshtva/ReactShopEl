import { StrictMode } from "react"; // ошибки
import { createRoot } from "react-dom/client"; // метод для создания корня React-приложения
import App from "./App.tsx";

// С ! - утверждаем, что элемент точно существует
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
