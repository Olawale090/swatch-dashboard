// import App from "./App.jsx";
// import { createRoot,ReactDOM } from "react-dom/client";
// import { initI18n } from "./utils/i18nUtils";

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Ensure that locales are loaded before rendering the app
// initI18n().then(() => {
//   const root = createRoot(document.getElementById("app"));
//   root.render(<App />);
// });


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);