import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/style.scss";

const root = createRoot(document.getElementById("root")!);

// Renders at once, so the browser can restore the scroll position after a reload
flushSync(() =>
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
);
