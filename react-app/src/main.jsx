import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { registerSW } from "virtual:pwa-register";

// Show a new version on the first open (fleet standard pwa-update, from
// FleetStandards/templates/pwa-update.ts): the page reloads once when a new
// build takes over, and the app re-checks when it returns to the front, when
// its window is clicked back into, and every 10 minutes while open.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    let busy = false;
    const check = () => {
      // One request at a time, and no time limit between them: a check skipped
      // for being "too soon" leaves a new version unnoticed.
      if (!navigator.onLine || busy) return;
      busy = true;
      registration
        .update()
        .catch(() => {})
        .finally(() => {
          busy = false;
        });
    };
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") check();
    });
    // A window that stays on screen beside another one never changes
    // visibility, so also check when it is clicked back into.
    window.addEventListener("focus", check);
    window.setInterval(check, 10 * 60 * 1000);
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
