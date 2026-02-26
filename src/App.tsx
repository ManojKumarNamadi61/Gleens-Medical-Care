import { useState, useEffect } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { AppDataProvider } from "./context/AppDataContext";
import { Toaster } from "sonner@2.0.3";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Set page title and favicon
  useEffect(() => {
    document.title =
      "Glenns Medical Center - Receptionist Portal";

    // Create a simple SVG favicon with the G logo
    const faviconSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="#6B7280"/>
        <path d="M30 35 Q30 28 37 28 L65 28 Q72 28 72 35 Q72 42 65 42 L50 42 L50 58 L65 58 Q72 58 72 65 Q72 72 65 72 L37 72 Q30 72 30 65 Z" fill="white"/>
        <path d="M45 45 Q38 45 38 52 Q38 59 45 59 L52 59 L52 45 Z" fill="#6B7280"/>
      </svg>
    `;

    const blob = new Blob([faviconSvg], {
      type: "image/svg+xml",
    });
    const url = URL.createObjectURL(blob);

    let link = document.querySelector(
      "link[rel~='icon']",
    ) as HTMLLinkElement;
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document
        .getElementsByTagName("head")[0]
        .appendChild(link);
    }
    link.href = url;

    return () => URL.revokeObjectURL(url);
  }, []);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <AppDataProvider>
      <Dashboard onLogout={() => setIsAuthenticated(false)} />
      <Toaster position="top-right" richColors />
    </AppDataProvider>
  );
}