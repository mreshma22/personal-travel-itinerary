import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "leaflet/dist/leaflet.css";
import "./index.css";
import App from "./App.jsx";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ItineraryProvider } from "./context/ItineraryContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ItineraryProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </ItineraryProvider>
    </AuthProvider>
  </StrictMode>
);
