import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MyButton from "./App.jsx";
import Counter from "./App.jsx";
import Button from "./App.jsx";
import App from "./App.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App/>
  </StrictMode>
);