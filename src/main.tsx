import { createRoot } from "react-dom/client";
import { App } from "./ui/App";
import "@fontsource-variable/nunito-sans";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/caveat/latin-600.css";
import "./ui/style.css";
createRoot(document.getElementById("root")!).render(<App />);
