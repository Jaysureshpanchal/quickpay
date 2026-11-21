
import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import App from "./App.jsx";
import CheckoutPage from "./components/CheckoutPage.jsx";
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/pay/:id"
          element={<CheckoutPage />}
        />
        <Route
          path="*"
          element={
            <div className="p-8 text-center">
              Page not found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
