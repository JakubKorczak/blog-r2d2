import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { worker } from "./mocks/browser";

worker.start().then(() => {
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
